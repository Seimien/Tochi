import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useHorizontalScroll } from '../../hooks/useHorizontalScroll';
import type { FoodItem, MenuCategory } from '../../types/menu';
import { MENU_HEADER_OFFSET } from '../../utils/layout';
import { FoodCard } from './FoodCard';
import { ScrollProgress } from './ScrollProgress';

interface CategorySectionProps {
  category: MenuCategory;
  items: FoodItem[];
  onSelectItem: (item: FoodItem) => void;
}

export function CategorySection({ category, items, onSelectItem }: CategorySectionProps) {
  const { ref, ratio, progress, canPrev, canNext, scrollByPage } =
  useHorizontalScroll<HTMLUListElement>();
  const headingId = `${category.id}-heading`;

  return (
    <section
      id={category.id}
      aria-labelledby={headingId}
      style={{ scrollMarginTop: MENU_HEADER_OFFSET }}
      className="py-block md:py-8">
      
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h3
              id={headingId}
              className="text-xl font-semibold tracking-[0.12em] text-white md:text-2xl">
              
              {category.name}
            </h3>
            <span className="text-xs font-medium text-white/45">
              {items.length} {items.length === 1 ? 'dish' : 'dishes'}
            </span>
          </div>
          <p className="mt-stack text-sm text-white/60">{category.description}</p>
        </div>

        <div className="hidden shrink-0 gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            disabled={!canPrev}
            aria-label={`Scroll ${category.name} left`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white/40 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            disabled={!canNext}
            aria-label={`Scroll ${category.name} right`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white/40 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={ref}
        aria-label={`${category.name} dishes`}
        className="no-scrollbar -mx-gutter mt-block flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-gutter px-gutter pb-2 pt-1 md:mx-0 md:scroll-px-0 md:px-0">
        
        {items.map((item) =>
        <li
          key={item.id}
          className="w-[68vw] max-w-[270px] shrink-0 snap-start sm:w-[248px] lg:w-[260px]">
          
            <FoodCard item={item} onSelect={onSelectItem} />
          </li>
        )}
      </ul>

      <div className="mt-4 flex items-center gap-3">
        <ScrollProgress ratio={ratio} progress={progress} label={category.name} />
        <span className="shrink-0 text-[11px] font-medium tabular-nums text-white/45">
          {canNext ? 'More dishes' : 'End of list'}
        </span>
      </div>
    </section>);

}
