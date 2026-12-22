import { useCallback, useEffect, useRef, useState } from 'react';
import { BasketDrawer, type BasketStep } from '../components/basket/BasketDrawer';
import { CatalogSection } from '../components/catalog/CatalogSection';
import { ConfirmationToast } from '../components/ConfirmationToast';
import { FoodDetailModal } from '../components/FoodDetailModal';
import { HeroSection } from '../components/hero/HeroSection';
import { scrollToElement } from '../hooks/useActiveCategory';
import type { FoodItem, MenuCategory } from '../types/menu';
import { useScreenInit } from '../useScreenInit';

interface HomeProps { categories: MenuCategory[]; items: FoodItem[]; }

export function Home({ categories, items }: HomeProps) {
  const screen = useScreenInit();
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(
    () => items.find((item) => item.id === screen?.detailId) ?? null
  );
  const [basketOpen, setBasketOpen] = useState<boolean>(Boolean(screen?.basketOpen));
  const [basketStep, setBasketStep] = useState<BasketStep>(
    screen?.basketStep === 'handoff' ? 'handoff' : 'basket'
  );
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();

  const initialScrollTarget = screen?.scrollTo as string | undefined;
  useEffect(() => {
    if (!initialScrollTarget) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(initialScrollTarget);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialScrollTarget]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const openBasket = useCallback(() => {
    setBasketStep('basket');
    setBasketOpen(true);
    setToast(null);
  }, []);

  const continueBrowsing = useCallback(() => {
    setBasketOpen(false);
    window.setTimeout(() => scrollToElement('menu'), 220);
  }, []);

  return (
    <main className="min-h-screen w-full bg-tochi-navy">
      <HeroSection onExploreMenu={() => scrollToElement('menu')} />
      <CatalogSection categories={categories} items={items} onSelectItem={setSelectedItem} onOpenBasket={openBasket} />

      <FoodDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onConfirm={showToast} />
      
      <BasketDrawer
        open={basketOpen}
        step={basketStep}
        onStepChange={setBasketStep}
        onClose={() => setBasketOpen(false)}
        onContinueBrowsing={continueBrowsing} />
      
      <ConfirmationToast message={toast} actionLabel="VIEW BASKET" onAction={openBasket} />
    </main>);

}
