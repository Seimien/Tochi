import { useState } from 'react';
import { Check, Copy, Info, MessageCircle } from 'lucide-react';
import { useBasket } from '../../contexts/BasketContext';
import { business, ordering } from '../../data/business';
import { formatRWF } from '../../utils/currency';

type CopyState = 'idle' | 'copied' | 'failed';

export function OrderHandoff() {
  const { lines, total, count } = useBasket();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const integrationActive = ordering.whatsappNumber.trim().length > 0;

  const summaryText = [
  `${business.name} — Order request`,
  '',
  ...lines.map((l) => `${l.quantity} × ${l.item.name}${l.variant ? ` (${l.variant.name})` : ''} — ${formatRWF(l.subtotal)}`),
  '',
  `Total: ${formatRWF(total)}`].
  join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    window.setTimeout(() => setCopyState('idle'), 2400);
  };

  const whatsappHref = integrationActive ?
  `https://wa.me/${ordering.whatsappNumber}?text=${encodeURIComponent(summaryText)}` :
  undefined;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-gutter py-block md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tochi-green">
          Order summary
        </p>
        <p className="mt-1 text-sm text-tochi-ink/60">
          {count} {count === 1 ? 'item' : 'items'} ready to order
        </p>

        <ul className="mt-4 divide-y divide-tochi-navy/10 rounded-card border border-tochi-navy/10 bg-tochi-soft">
          {lines.map((line) =>
          <li key={line.item.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-tochi-navy">{line.item.name}</p>
                <p className="text-xs text-tochi-ink/55">
                  {line.quantity} × {formatRWF(line.unitPrice)}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold tabular-nums text-tochi-navy">
                {formatRWF(line.subtotal)}
              </span>
            </li>
          )}
          <li className="flex items-center justify-between px-4 py-4">
            <span className="text-sm font-semibold text-tochi-navy">Total</span>
            <span className="text-lg font-bold tabular-nums text-tochi-navy">
              {formatRWF(total)}
            </span>
          </li>
        </ul>

        {!integrationActive &&
        <div
          role="note"
          className="mt-block flex gap-3 rounded-card border border-amber-200 bg-amber-50 p-4">
          
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-tochi-navy">
                Online ordering isn’t active yet
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-tochi-ink/70">
                No order has been placed and no payment has been taken. Copy your order summary
                to share it with TOCHI EXCLUSIVE directly while ordering is being set up.
              </p>
            </div>
          </div>
        }

        {ordering.pricesAreSamples &&
        <p className="mt-4 text-[11px] text-tochi-ink/45">
            Totals are calculated from sample prices for demonstration.
          </p>
        }
      </div>

      <div
        className="shrink-0 space-y-3 border-t border-tochi-navy/10 px-gutter pt-4 md:px-8"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}>
        
        {integrationActive ?
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-control bg-tochi-green text-sm font-semibold tracking-[0.14em] text-white transition hover:bg-tochi-green-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2">
          
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            SEND ORDER VIA WHATSAPP
          </a> :

        <button
          type="button"
          disabled
          aria-describedby="ordering-status"
          className="flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-control bg-tochi-navy/10 text-sm font-semibold tracking-[0.14em] text-tochi-navy/40">
          
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            SEND ORDER · COMING SOON
          </button>
        }
        <span id="ordering-status" className="sr-only">
          Ordering integration is not yet active.
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-control border border-tochi-navy/15 text-sm font-semibold tracking-[0.1em] text-tochi-navy transition hover:border-tochi-navy/40 hover:bg-tochi-soft active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
          
          {copyState === 'copied' ?
          <>
              <Check className="h-4 w-4 text-tochi-green" aria-hidden="true" />
              SUMMARY COPIED
            </> :
          copyState === 'failed' ?
          'COPY UNAVAILABLE ON THIS DEVICE' :

          <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              COPY ORDER SUMMARY
            </>
          }
        </button>
      </div>
    </div>);

}
