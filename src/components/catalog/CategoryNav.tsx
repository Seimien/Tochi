import { useEffect, useRef } from 'react';
import type { MenuCategory } from '../../types/menu';

interface CategoryNavProps {
  categories: MenuCategory[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({ categories, activeId, onSelect }: CategoryNavProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const activeButton = list?.querySelector<HTMLButtonElement>(`[data-category="${activeId}"]`);
    if (!list || !activeButton) return;
    const target = activeButton.offsetLeft - (list.clientWidth - activeButton.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [activeId]);

  return (
    <nav aria-label="Menu categories">
      <ul
        ref={listRef}
        className="no-scrollbar flex gap-2 overflow-x-auto px-gutter pb-3 md:justify-center md:px-gutter-md">
        
        {categories.map((category) => {
          const isActive = category.id === activeId;
          return (
            <li key={category.id} className="shrink-0">
              <button
                type="button"
                data-category={category.id}
                onClick={() => onSelect(category.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`h-9 rounded-full px-4 text-xs font-semibold tracking-[0.14em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2 focus-visible:ring-offset-tochi-navy ${
                isActive ?
                'bg-white text-tochi-navy' :
                'border border-white/15 text-white/70 hover:border-white/35 hover:text-white'}`
                }>
                
                {category.name}
              </button>
            </li>);

        })}
      </ul>
    </nav>);

}
