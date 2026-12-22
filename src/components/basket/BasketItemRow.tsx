import { Trash2 } from 'lucide-react';
import { useBasket } from '../../contexts/BasketContext';
import type { BasketLine } from '../../types/menu';
import { formatRWF } from '../../utils/currency';
import { FoodImage } from '../FoodImage';
import { QuantitySelector } from '../QuantitySelector';

interface BasketItemRowProps {
  line: BasketLine;
}

export function BasketItemRow({ line }: BasketItemRowProps) {
  const { setQuantity, removeItem } = useBasket();
  const { item, quantity, subtotal, variant, unitPrice, instructions } = line;

  return (
    <li className="flex gap-4 py-4">
      <FoodImage
        src={item.image}
        alt={item.name}
        fallbackTone="light"
        className="h-20 w-20 shrink-0 rounded-control" />
      
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold text-tochi-navy">{item.name}</h3>
            <p className="text-[13px] text-tochi-ink/55">
              {variant ? `${variant.name} · ` : ''}{formatRWF(unitPrice)} each
            </p>
            {instructions && <p className="mt-1 text-xs text-tochi-ink/55">Note: {instructions}</p>}
          </div>
          <button
            type="button"
            onClick={() => removeItem(line.key)}
            aria-label={`Remove ${item.name} from basket`}
            className="-mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-tochi-ink/45 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantitySelector
            size="sm"
            value={quantity}
            onChange={(value) => setQuantity(line.key, value)}
            itemName={item.name} />
          
          <span className="text-[15px] font-semibold tabular-nums text-tochi-navy">
            {formatRWF(subtotal)}
          </span>
        </div>
      </div>
    </li>);

}
