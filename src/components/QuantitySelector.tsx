import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  itemName: string;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantitySelector({
  value,
  onChange,
  itemName,
  min = 1,
  max = 20,
  size = 'md'
}: QuantitySelectorProps) {
  const button =
  size === 'md' ? 'h-11 w-11 rounded-control' : 'h-9 w-9 rounded-[10px]';
  const icon = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  const count = size === 'md' ? 'min-w-[2.75rem] text-lg' : 'min-w-[2rem] text-[15px]';

  return (
    <div
      className="inline-flex items-center rounded-control border border-tochi-navy/10 bg-tochi-soft p-1"
      role="group"
      aria-label={`Quantity for ${itemName}`}>
      
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${itemName}`}
        className={`${button} flex items-center justify-center bg-white text-tochi-navy shadow-sm transition hover:bg-tochi-green-soft active:scale-95 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-tochi-navy/30 disabled:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green`}>
        
        <Minus className={icon} strokeWidth={2.4} />
      </button>
      <output
        aria-live="polite"
        aria-label={`${value} selected`}
        className={`${count} text-center font-semibold tabular-nums text-tochi-navy`}>
        
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase quantity of ${itemName}`}
        className={`${button} flex items-center justify-center bg-white text-tochi-navy shadow-sm transition hover:bg-tochi-green-soft active:scale-95 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-tochi-navy/30 disabled:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green`}>
        
        <Plus className={icon} strokeWidth={2.4} />
      </button>
    </div>);

}
