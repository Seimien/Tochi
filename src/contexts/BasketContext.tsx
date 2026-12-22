import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { menuItems as fallbackItems } from '../data/menu';
import type { BasketEntry, BasketLine, MenuVariant } from '../types/menu';

const STORAGE_KEY = 'tochi-exclusive-basket';
const MAX_QUANTITY = 20;

interface BasketContextValue {
  lines: BasketLine[];
  count: number;
  total: number;
  getQuantity: (id: string, variantId?: string) => number;
  addItem: (id: string, quantity: number, variantId?: string, instructions?: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

const BasketContext = createContext<BasketContextValue | null>(null);

const entryKey = (id: string, variantId?: string) => `${id}:${variantId ?? 'standard'}`;

function readStoredBasket(itemsById: Map<string, import('../types/menu').FoodItem>): BasketEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is BasketEntry =>
      typeof entry === 'object' &&
      entry !== null &&
      typeof (entry as BasketEntry).id === 'string' &&
      typeof (entry as BasketEntry).quantity === 'number' &&
      itemsById.get((entry as BasketEntry).id)?.published === true
    );
  } catch {
    return [];
  }
}

const clamp = (value: number) => Math.max(1, Math.min(MAX_QUANTITY, Math.round(value)));

interface BasketProviderProps {
  children: React.ReactNode;
  items?: import('../types/menu').FoodItem[];
  /** Overrides stored basket (used for previews). Not persisted. */
  initialEntries?: BasketEntry[];
}

export function BasketProvider({ children, initialEntries, items = fallbackItems }: BasketProviderProps) {
  const persist = initialEntries === undefined;
  const itemsById = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);
  const [entries, setEntries] = useState<BasketEntry[]>(() =>
  initialEntries ? initialEntries : readStoredBasket(new Map(fallbackItems.map((item) => [item.id, item])))
  );

  useEffect(() => {
    setEntries((previous) => previous.filter((entry) => itemsById.get(entry.id)?.published));
  }, [itemsById]);

  useEffect(() => {
    if (!persist) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {

      // Storage unavailable — basket still works for this session.
    }}, [entries, persist]);

  const addItem = useCallback((id: string, quantity: number, variantId?: string, instructions?: string) => {
    setEntries((prev) => {
      const existing = prev.find((entry) => entryKey(entry.id, entry.variantId) === entryKey(id, variantId));
      if (existing) {
        return prev.map((entry) =>
        entryKey(entry.id, entry.variantId) === entryKey(id, variantId) ?
        { ...entry, quantity: clamp(entry.quantity + quantity), instructions: instructions || entry.instructions } : entry
        );
      }
      return [...prev, { id, quantity: clamp(quantity), variantId, instructions: instructions || undefined }];
    });
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setEntries((prev) => {
      if (!prev.some((entry) => entryKey(entry.id, entry.variantId) === key)) return prev;
      return prev.map((entry) => entryKey(entry.id, entry.variantId) === key ? { ...entry, quantity: clamp(quantity) } : entry);
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setEntries((prev) => prev.filter((entry) => entryKey(entry.id, entry.variantId) !== key));
  }, []);

  const clear = useCallback(() => setEntries([]), []);

  const value = useMemo<BasketContextValue>(() => {
    const lines: BasketLine[] = entries.flatMap((entry) => {
      const item = itemsById.get(entry.id);
      if (!item || !item.published || item.price === null) return [];
      const variant: MenuVariant | undefined = item.variants?.find((candidate) => candidate.id === entry.variantId);
      if (entry.variantId && !variant) return [];
      const unitPrice = variant?.price ?? item.price;
      return [{
        key: entryKey(entry.id, entry.variantId), item, quantity: entry.quantity, variant,
        unitPrice, instructions: entry.instructions, subtotal: unitPrice * entry.quantity
      }];
    });
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.subtotal, 0),
      getQuantity: (id, variantId) => entries.find((entry) => entryKey(entry.id, entry.variantId) === entryKey(id, variantId))?.quantity ?? 0,
      addItem,
      setQuantity,
      removeItem,
      clear
    };
  }, [entries, itemsById, addItem, setQuantity, removeItem, clear]);

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error('useBasket must be used inside BasketProvider');
  return ctx;
}
