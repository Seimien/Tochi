import { AnimatePresence, motion } from 'framer-motion';
import { Bike } from 'lucide-react';
import { useBasket } from '../../contexts/BasketContext';
import { BrandLogo } from '../brand/BrandLogo';
import { MENU_HEADER_HEIGHT } from '../../utils/layout';
import { CategoryNav } from './CategoryNav';
import type { MenuCategory } from '../../types/menu';

interface MenuHeaderProps {
  categories: MenuCategory[];
  pinned: boolean;
  activeCategory: string;
  onSelectCategory: (id: string) => void;
  onOpenBasket: () => void;
  onBrandClick: () => void;
}

export function MenuHeader({
  categories,
  pinned,
  activeCategory,
  onSelectCategory,
  onOpenBasket,
  onBrandClick
}: MenuHeaderProps) {
  const { count } = useBasket();

  return (
    // Placeholder reserves the header's height so content doesn't jump when it pins.
    <div style={{ height: MENU_HEADER_HEIGHT }} className="relative z-30">
    <header
        className={`${
        pinned ? 'fixed inset-x-0 top-0 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]' : 'absolute inset-x-0 top-0'} border-b border-white/10 bg-tochi-navy/95 backdrop-blur-md`
        }
        style={{ height: MENU_HEADER_HEIGHT }}>
        
      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-gutter md:px-gutter-md">
        <button
            type="button"
            onClick={onBrandClick}
            aria-label="TOCHI EXCLUSIVE — back to top"
            className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
          <BrandLogo size="sm" tone="light" exclusive="inline" />
        </button>

        <button
            type="button"
            onClick={onOpenBasket}
            aria-label={`Open basket, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative -mr-2 flex h-11 w-11 items-center justify-center rounded-md text-white transition hover:text-tochi-green active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
          <Bike className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          <AnimatePresence>
            {count > 0 &&
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className="absolute right-0 top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-tochi-green px-1 text-[11px] font-semibold tabular-nums text-white ring-2 ring-tochi-navy"
                aria-hidden="true">
                
                {count > 99 ? '99+' : count}
              </motion.span>
              }
          </AnimatePresence>
        </button>
      </div>
      <div className="mx-auto max-w-content">
        <CategoryNav categories={categories} activeId={activeCategory} onSelect={onSelectCategory} />
      </div>
    </header>
    </div>);

}
