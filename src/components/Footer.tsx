import { MapPin, Phone } from 'lucide-react';
import { business } from '../data/business';
import { BrandLogo } from './brand/BrandLogo';

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden">
      {/* Soft solid highlights behind the glass so the blur reads */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-0 h-44 w-44 rounded-full bg-tochi-green/35 blur-3xl" />
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[12%] h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      

      <div
        className="relative w-full border-t border-white/15 bg-white/[0.04] px-gutter pt-10 text-center shadow-glass backdrop-blur-xl md:px-gutter-md md:pt-12"
        style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}>
        
        <BrandLogo size="md" tone="light" exclusive="stacked" />

        <address className="mt-block flex flex-col items-center gap-3 not-italic">
          <p className="flex items-center gap-2 text-sm text-white/80">
            <MapPin className="h-4 w-4 shrink-0 text-tochi-green" aria-hidden="true" />
            <span>{business.address}</span>
          </p>
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-md text-sm text-white/80 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
            <Phone className="h-4 w-4 shrink-0 text-tochi-green" aria-hidden="true" />
            <span>{business.phoneDisplay}</span>
          </a>
        </address>

        <div className="mx-auto mt-block h-px w-16 bg-white/15" aria-hidden="true" />
        <p className="mt-block text-xs text-white/55">{business.copyright}</p>
      </div>
    </footer>);

}
