import React, { useState } from 'react';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useBasket } from '../contexts/BasketContext';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { FoodItem } from '../types/menu';
import { formatRWF } from '../utils/currency';
import { FoodImage } from './FoodImage';
import { QuantitySelector } from './QuantitySelector';

interface FoodDetailModalProps {
  item: FoodItem | null;
  onClose: () => void;
  onConfirm: (message: string) => void;
}

export function FoodDetailModal({ item, onClose, onConfirm }: FoodDetailModalProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const reduceMotion = useReducedMotion();
  const dragControls = useDragControls();
  const closeRef = useDialogBehavior<HTMLButtonElement>(item !== null, onClose);

  const sheetMotion = reduceMotion ?
  { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } } :
  isDesktop ?
  {
    initial: { opacity: 0, scale: 0.96, y: 12 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.97, y: 8 }
  } :
  { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } };

  return (
    <AnimatePresence>
      {item &&
      <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-gutter-md">
          <motion.div
          className="absolute inset-0 bg-tochi-ink/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="food-detail-title"
          {...sheetMotion}
          transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          drag={isDesktop ? false : 'y'}
          dragListener={false}
          dragControls={dragControls}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.7 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 110 || info.velocity.y > 650) onClose();
          }}
          className="relative flex max-h-[94svh] w-full flex-col overflow-hidden rounded-t-sheet bg-white shadow-sheet md:grid md:max-h-[88vh] md:max-w-4xl md:grid-cols-2 md:rounded-sheet">
          
            <FoodDetailContent
            key={item.id}
            item={item}
            closeRef={closeRef}
            onClose={onClose}
            onConfirm={onConfirm}
            onDragStart={(event) => !isDesktop && dragControls.start(event)} />
          
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}

interface FoodDetailContentProps {
  item: FoodItem;
  closeRef: React.RefObject<HTMLButtonElement>;
  onClose: () => void;
  onConfirm: (message: string) => void;
  onDragStart: (event: React.PointerEvent) => void;
}

function FoodDetailContent({
  item,
  closeRef,
  onClose,
  onConfirm,
  onDragStart
}: FoodDetailContentProps) {
  const { getQuantity, addItem, setQuantity } = useBasket();
  const [variantId, setVariantId] = useState(item.variants?.[0]?.id);
  const [instructions, setInstructions] = useState('');
  const selectedVariant = item.variants?.find((variant) => variant.id === variantId);
  const unitPrice = selectedVariant?.price ?? item.price;
  const inBasket = getQuantity(item.id, variantId);
  const [quantity, setLocalQuantity] = useState(inBasket > 0 ? inBasket : 1);
  const isUpdate = inBasket > 0;
  const unchanged = isUpdate && quantity === inBasket;

  const handleSubmit = () => {
    if (!item.available || unitPrice === null) return;
    if (isUpdate) {
      setQuantity(`${item.id}:${variantId ?? 'standard'}`, quantity);
      onConfirm(`${item.name} updated — ${quantity} in basket`);
    } else {
      addItem(item.id, quantity, variantId, instructions);
      onConfirm(`${quantity} × ${item.name} added to basket`);
    }
    onClose();
  };

  return (
    <>
      {/* Image shrinks to make room so all info stays visible without scrolling */}
      <div
        className="relative min-h-[7.5rem] shrink touch-none md:h-full md:min-h-[440px]"
        style={{ height: 'min(36svh, 72vw)' }}
        onPointerDown={onDragStart}>
        
        <FoodImage
          src={item.image}
          alt={item.name}
          eager
          fallbackTone="light"
          className="absolute inset-0 h-full w-full" />
        
        <div className="absolute inset-x-0 top-0 flex justify-center pt-2.5 md:hidden">
          <span className="h-1.5 w-11 rounded-full bg-white/85 shadow" aria-hidden="true" />
        </div>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close details"
        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-tochi-navy shadow-md transition hover:bg-white active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
        
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Info — never scrolls */}
      <div
        className="flex shrink-0 flex-col px-gutter pt-5 md:justify-center md:px-8 md:py-10"
        style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
        
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tochi-green">
          {item.category}
        </p>
        <h2
          id="food-detail-title"
          className="mt-1 text-xl font-semibold leading-tight text-tochi-navy md:text-[28px]">
          
          {item.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-tochi-ink/70 md:text-[15px]">
          {item.details}
        </p>

        {item.variants &&
        <fieldset className="mt-4">
            <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-tochi-ink/55">Choose portion</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {item.variants.map((variant) =>
              <button
                key={variant.id}
                type="button"
                onClick={() => { setVariantId(variant.id); setLocalQuantity(getQuantity(item.id, variant.id) || 1); }}
                aria-pressed={variant.id === variantId}
                className={`rounded-control border px-3 py-2 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green ${
                variant.id === variantId ? 'border-tochi-green bg-tochi-green/10 text-tochi-navy' : 'border-tochi-navy/15 text-tochi-ink/70 hover:border-tochi-navy/35'}`}>
                  <span className="block font-semibold">{variant.name}</span>
                  <span className="text-xs">{formatRWF(variant.price)}</span>
                </button>)}
            </div>
          </fieldset>
        }

        {/* Price + quantity — always visible */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-card bg-tochi-soft px-4 py-3">
          <div>
            <p className="text-lg font-bold leading-tight text-tochi-navy">
              {unitPrice === null ? 'Price pending' : formatRWF(unitPrice)}
            </p>
            <p className="text-[11px] text-tochi-ink/50">
              {selectedVariant?.name ? `${selectedVariant.name} portion` : 'each'}
            </p>
          </div>
          <QuantitySelector value={quantity} onChange={setLocalQuantity} itemName={item.name} />
        </div>

        {isUpdate &&
        <p className="mt-2 text-[12px] text-tochi-green-dark">
            You already have {inBasket} in your basket.
          </p>
        }

        <label className="mt-3 block text-xs font-medium text-tochi-ink/65">
          Special instructions <span className="font-normal">(optional)</span>
          <input
            value={instructions}
            onChange={(event) => setInstructions(event.target.value.slice(0, 180))}
            maxLength={180}
            placeholder="e.g. no pepper"
            className="mt-1.5 h-11 w-full rounded-control border border-tochi-navy/15 px-3 text-sm text-tochi-navy outline-none placeholder:text-tochi-ink/35 focus:border-tochi-green focus:ring-2 focus:ring-tochi-green/25" />
        </label>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!item.available || unitPrice === null || unchanged}
          className="mt-4 flex h-14 w-full shrink-0 items-center justify-between rounded-control bg-tochi-navy px-6 text-sm font-semibold tracking-[0.14em] text-white shadow-cta transition hover:bg-tochi-navy-light active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-tochi-navy/30 disabled:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2">
          
          <span>
            {!item.available || unitPrice === null ?
            'CURRENTLY UNAVAILABLE' :
            isUpdate ?
            unchanged ?
            'IN YOUR BASKET' :
            'UPDATE BASKET' :
            'ADD TO BASKET'}
          </span>
          <span className="tabular-nums tracking-normal">{unitPrice === null ? '' : formatRWF(unitPrice * quantity)}</span>
        </button>
      </div>
    </>);

}
