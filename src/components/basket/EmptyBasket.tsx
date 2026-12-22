import { Bike } from 'lucide-react';

interface EmptyBasketProps {
  onContinueBrowsing: () => void;
}

export function EmptyBasket({ onContinueBrowsing }: EmptyBasketProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-gutter py-section text-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-tochi-green-soft">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-dashed border-tochi-green/30" />
        
        <Bike className="h-10 w-10 text-tochi-green" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h3 className="mt-block text-lg font-semibold text-tochi-navy">Your basket is empty</h3>
      <p className="mt-stack max-w-[28ch] text-sm leading-relaxed text-tochi-ink/60">
        Explore the menu and add your favourite Nigerian dishes.
      </p>
      <button
        type="button"
        onClick={onContinueBrowsing}
        className="mt-block h-12 rounded-control bg-tochi-navy px-8 text-sm font-semibold tracking-[0.14em] text-white shadow-cta transition hover:bg-tochi-navy-light active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2">
        
        CONTINUE BROWSING
      </button>
    </div>);

}
