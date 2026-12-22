import type { FoodItem } from '../../types/menu';
import { formatRWF } from '../../utils/currency';
import { FoodImage } from '../FoodImage';

interface FoodCardProps {
  item: FoodItem;
  onSelect: (item: FoodItem) => void;
}

export function FoodCard({ item, onSelect }: FoodCardProps) {
  const displayPrice = item.variants?.[0]?.price ?? item.price;
  const priceLabel = displayPrice === null ? 'Price pending' : `${item.variants ? 'From ' : ''}${formatRWF(displayPrice)}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`${item.name}, ${priceLabel}. View details`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-white/10 bg-tochi-navy-deep text-left shadow-card transition duration-300 hover:-translate-y-1 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2 focus-visible:ring-offset-tochi-navy">
      
      <FoodImage
        src={item.image}
        alt={item.name}
        className="aspect-[4/3] w-full [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105" />
      
      <div className="flex flex-1 flex-col p-card">
        <h4 className="truncate text-[15px] font-semibold text-white">{item.name}</h4>
        <p className="mt-1 truncate text-[13px] text-white/60">{item.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[15px] font-semibold text-white">{priceLabel}</span>
          {!item.available &&
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/60">
              Unavailable
            </span>
          }
        </div>
      </div>
    </button>);

}
