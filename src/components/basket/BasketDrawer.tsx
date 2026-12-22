import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useBasket } from '../../contexts/BasketContext';
import { ordering } from '../../data/business';
import { useDialogBehavior } from '../../hooks/useDialogBehavior';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { formatRWF } from '../../utils/currency';
import { BasketItemRow } from './BasketItemRow';
import { EmptyBasket } from './EmptyBasket';
import { OrderHandoff } from './OrderHandoff';

export type BasketStep = 'basket' | 'handoff';

interface BasketDrawerProps {
  open: boolean;
  step: BasketStep;
  onStepChange: (step: BasketStep) => void;
  onClose: () => void;
  onContinueBrowsing: () => void;
}

export function BasketDrawer({
  open,
  step,
  onStepChange,
  onClose,
  onContinueBrowsing
}: BasketDrawerProps) {
  const { lines, count, total } = useBasket();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const reduceMotion = useReducedMotion();
  const closeRef = useDialogBehavior<HTMLButtonElement>(open, onClose);
  const isEmpty = lines.length === 0;
  const activeStep: BasketStep = isEmpty ? 'basket' : step;

  const panelMotion = reduceMotion ?
  { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } } :
  isDesktop ?
  { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } } :
  { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } };

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch">
          <motion.div
          className="absolute inset-0 bg-tochi-ink/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true" />
        
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="basket-title"
          {...panelMotion}
          transition={{ type: 'spring', stiffness: 360, damping: 38 }}
          className="relative flex h-[92svh] w-full flex-col overflow-hidden rounded-t-sheet bg-white shadow-sheet md:h-full md:max-w-[440px] md:rounded-none md:rounded-l-sheet">
          
            <header className="flex h-16 shrink-0 items-center gap-2 border-b border-tochi-navy/10 px-gutter md:px-8">
              {activeStep === 'handoff' &&
            <button
              type="button"
              onClick={() => onStepChange('basket')}
              aria-label="Back to basket"
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-tochi-navy transition hover:bg-tochi-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
              
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
            }
              <h2 id="basket-title" className="flex-1 text-lg font-semibold text-tochi-navy">
                {activeStep === 'handoff' ? 'Ready to order' : 'Your basket'}
                {activeStep === 'basket' && count > 0 &&
              <span className="ml-2 text-sm font-medium text-tochi-ink/50">
                    ({count} {count === 1 ? 'item' : 'items'})
                  </span>
              }
              </h2>
              <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close basket"
              className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-tochi-navy transition hover:bg-tochi-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
              
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {isEmpty ?
          <EmptyBasket onContinueBrowsing={onContinueBrowsing} /> :
          activeStep === 'handoff' ?
          <OrderHandoff /> :

          <>
                <ul className="min-h-0 flex-1 divide-y divide-tochi-navy/10 overflow-y-auto px-gutter md:px-8">
                  {lines.map((line) =>
              <BasketItemRow key={line.key} line={line} />
              )}
                </ul>
                <div
              className="shrink-0 border-t border-tochi-navy/10 bg-white px-gutter pt-4 md:px-8"
              style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}>
              
                  <dl className="space-y-1.5">
                    <div className="flex justify-between text-sm text-tochi-ink/60">
                      <dt>Items</dt>
                      <dd className="tabular-nums">{count}</dd>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-base font-semibold text-tochi-navy">Total</dt>
                      <dd className="text-xl font-bold tabular-nums text-tochi-navy">
                        {formatRWF(total)}
                      </dd>
                    </div>
                  </dl>
                  {ordering.pricesAreSamples &&
              <p className="mt-1 text-[11px] text-tochi-ink/45">Based on sample prices.</p>
              }
                  <button
                type="button"
                onClick={() => onStepChange('handoff')}
                className="mt-4 flex h-14 w-full items-center justify-center rounded-control bg-tochi-navy text-sm font-semibold tracking-[0.14em] text-white shadow-cta transition hover:bg-tochi-navy-light active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2">
                
                    PROCEED TO ORDER
                  </button>
                  <button
                type="button"
                onClick={onContinueBrowsing}
                className="mt-2 flex h-11 w-full items-center justify-center rounded-control text-sm font-medium text-tochi-navy/70 transition hover:text-tochi-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
                
                    Continue browsing
                  </button>
                </div>
              </>
          }
          </motion.aside>
        </div>
      }
    </AnimatePresence>);

}
