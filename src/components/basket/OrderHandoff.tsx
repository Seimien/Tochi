import { useState, type FormEvent } from 'react';
import { Check, Copy, Info, MessageCircle } from 'lucide-react';
import { useBasket } from '../../contexts/BasketContext';
import { business, ordering } from '../../data/business';
import { formatRWF } from '../../utils/currency';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

type CopyState = 'idle' | 'copied' | 'failed';

export function OrderHandoff() {
  const { lines, total, count } = useBasket();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [instructions, setInstructions] = useState('');
  const [reference, setReference] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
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

  const submitOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || !/^((\+250)|250|0)7[2389][0-9]{7}$/.test(phone) || !name.trim()) {
      setError('Enter your name and a valid Rwanda mobile number.');
      return;
    }
    setSubmitting(true); setError(null);
    const legacyCodes = [...new Set(lines.map((line) => line.item.id).filter((id) => /^M\d{3}$/.test(id)))];
    let itemIdByLegacyCode = new Map<string, string>();
    let variantIdByLegacyKey = new Map<string, string>();
    if (legacyCodes.length) {
      const { data: legacyItems, error: lookupError } = await supabase
        .from('menu_items')
        .select('id,menu_code,variants:menu_variants(id,name,available)')
        .in('menu_code', legacyCodes)
        .eq('published', true)
        .is('archived_at', null);
      if (lookupError || !legacyItems || legacyItems.length !== legacyCodes.length) {
        setSubmitting(false); setError('Your menu was refreshed. Please reopen your basket and try again.'); return;
      }
      itemIdByLegacyCode = new Map(legacyItems.map((item) => [item.menu_code, item.id]));
      for (const item of legacyItems) for (const variant of item.variants ?? []) {
        if (variant.available) variantIdByLegacyKey.set(`${item.menu_code}:${variant.name}`, variant.id);
      }
    }
    const submittedLines = lines.map((line) => {
      const isLegacy = /^M\d{3}$/.test(line.item.id);
      const menuItemId = isLegacy ? itemIdByLegacyCode.get(line.item.id) : line.item.id;
      const variantId = isLegacy && line.variant ? variantIdByLegacyKey.get(`${line.item.id}:${line.variant.name}`) : line.variant?.id;
      return { menu_item_id: menuItemId, variant_id: variantId ?? null, quantity: line.quantity, special_instructions: line.instructions ?? '' };
    });
    if (submittedLines.some((line) => !line.menu_item_id)) {
      setSubmitting(false); setError('A basket item is no longer available. Please refresh your basket.'); return;
    }
    const idempotencyKey = crypto.randomUUID();
    const { data, error: rpcError } = await supabase.rpc('create_customer_order', {
      p_customer_name: name.trim(), p_customer_phone: phone, p_customer_instructions: instructions,
      p_idempotency_key: idempotencyKey,
      p_lines: submittedLines
    });
    setSubmitting(false);
    if (rpcError) { setError(rpcError.message); return; }
    setReference(data?.[0]?.order_reference ?? null);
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

        {reference ?
        <section className="mt-block rounded-card border border-tochi-green/25 bg-tochi-green-soft p-4">
            <p className="text-sm font-semibold text-tochi-navy">Order received - {reference}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-tochi-ink/70">Please call the restaurant to confirm availability before paying. Do not share your MoMo PIN. Payment is verified by staff after confirmation.</p>
          </section> :
        <form onSubmit={submitOrder} className="mt-block space-y-3">
            <p className="text-sm font-semibold text-tochi-navy">Your details</p>
            <input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Your name" className="h-12 w-full rounded-control border border-tochi-navy/15 px-3 text-sm outline-none focus:border-tochi-green focus:ring-2 focus:ring-tochi-green/25" />
            <input value={phone} onChange={(event) => setPhone(event.target.value)} required inputMode="tel" placeholder="Rwanda number, e.g. 078..." className="h-12 w-full rounded-control border border-tochi-navy/15 px-3 text-sm outline-none focus:border-tochi-green focus:ring-2 focus:ring-tochi-green/25" />
            <input value={instructions} onChange={(event) => setInstructions(event.target.value.slice(0, 500))} maxLength={500} placeholder="Order instructions (optional)" className="h-12 w-full rounded-control border border-tochi-navy/15 px-3 text-sm outline-none focus:border-tochi-green focus:ring-2 focus:ring-tochi-green/25" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={!isSupabaseConfigured || submitting} className="flex h-14 w-full items-center justify-center rounded-control bg-tochi-green text-sm font-semibold tracking-[0.12em] text-white disabled:cursor-not-allowed disabled:bg-tochi-navy/30">
              {submitting ? 'SENDING...' : isSupabaseConfigured ? 'SUBMIT ORDER' : 'ORDERING SETUP REQUIRED'}
            </button>
          </form>}

        {!integrationActive && !isSupabaseConfigured &&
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

        {isSupabaseConfigured && !reference &&
        <p className="mt-4 text-[13px] leading-relaxed text-tochi-ink/65">
            Submit your request first. The restaurant will confirm availability before you pay by MTN MoMo.
          </p>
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
