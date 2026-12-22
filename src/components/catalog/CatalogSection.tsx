import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, menuItems } from '../../data/menu';
import { scrollToElement, useActiveCategory } from '../../hooks/useActiveCategory';
import type { FoodItem } from '../../types/menu';
import { MENU_HEADER_OFFSET } from '../../utils/layout';
import { Footer } from '../Footer';
import { CategorySection } from './CategorySection';
import { MenuHeader } from './MenuHeader';

interface CatalogSectionProps {
  onSelectItem: (item: FoodItem) => void;
  onOpenBasket: () => void;
}

export function CatalogSection({ onSelectItem, onOpenBasket }: CatalogSectionProps) {
  const categoryIds = useMemo(() => categories.map((c) => c.id), []);
  const activeCategory = useActiveCategory(categoryIds, MENU_HEADER_OFFSET);
  const sectionRef = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);

  // Pin the header to the viewport while the menu is being scrolled.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPinned(rect.top <= 0 && rect.bottom > MENU_HEADER_OFFSET);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-labelledby="menu-title"
      className="relative w-full snap-start bg-tochi-navy">
      
      <MenuHeader
        pinned={pinned}
        activeCategory={activeCategory}
        onSelectCategory={(id) => scrollToElement(id, MENU_HEADER_OFFSET - 8)}
        onOpenBasket={onOpenBasket}
        onBrandClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
      

      <div className="mx-auto max-w-content px-gutter pb-section pt-stack md:px-gutter-md">
        <h2 id="menu-title" className="sr-only">
          Menu
        </h2>

        <div className="divide-y divide-white/[0.07]">
          {categories.map((category) =>
          <CategorySection
            key={category.id}
            category={category}
            items={menuItems.filter((item) => item.category === category.id && item.published)}
            onSelectItem={onSelectItem} />

          )}
        </div>
      </div>

      <Footer />
    </section>);

}
