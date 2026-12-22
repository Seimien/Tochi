import { motion, useReducedMotion } from 'framer-motion';
import { CornerRightDown } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { HeroFoodOrbit } from './HeroFoodOrbit';

interface HeroSectionProps {
  onExploreMenu: () => void;
}

export function HeroSection({ onExploreMenu }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const fade = (delay: number) =>
  reduceMotion ?
  {} :
  {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex h-[100svh] w-full snap-start flex-col items-center overflow-hidden bg-white"
      style={{
        paddingTop: 'max(env(safe-area-inset-top), clamp(1.25rem, 3.5svh, 2.5rem))',
        paddingBottom: 'max(env(safe-area-inset-bottom), clamp(1rem, 3svh, 2.25rem))',
        rowGap: 'clamp(0.75rem, 2.4svh, 1.75rem)'
      }}>
      
      {/* A. Branding + B. Headline */}
      <div
        className="flex w-full shrink-0 flex-col items-center px-gutter"
        style={{ rowGap: 'clamp(1.25rem, 4.2svh, 3rem)' }}>
        
        <motion.header {...fade(0)}>
          <BrandLogo
            size="lg"
            tone="dark"
            style={{ fontSize: 'clamp(1.75rem, min(8.5vw, 4.6svh), 2.75rem)' }} />
          
        </motion.header>

        <motion.h1
          {...fade(0.05)}
          id="hero-title"
          className="w-full max-w-[20ch] text-center font-semibold leading-[1.2] text-tochi-navy"
          style={{ fontSize: 'clamp(1.125rem, min(5.4vw, 3svh), 2.25rem)' }}>
          
          Authentic Nigerian Flavours, Delivered in{' '}
          <span className="text-tochi-green">Kigali.</span>
        </motion.h1>
      </div>

      {/* C. Central green banner — full-bleed, square edges */}
      <motion.div
        {...fade(0.1)}
        className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-tochi-green"
        style={{ containerType: 'size' }}>
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15" />
        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-black/10" />
        
        <HeroFoodOrbit />
      </motion.div>

      {/* D. Summary */}
      <motion.p
        {...fade(0.15)}
        className="w-full max-w-[44ch] shrink-0 px-gutter text-center leading-relaxed text-tochi-ink/70"
        style={{ fontSize: 'clamp(0.75rem, min(3.5vw, 1.75svh), 1rem)' }}>
        
        From rich Nigerian Jollof to traditional Swallows and delicious local favourites,
        discover freshly prepared Nigerian food made to satisfy your cravings.
      </motion.p>

      {/* E. CTA */}
      <motion.div {...fade(0.2)} className="flex shrink-0 justify-center">
        <motion.button
          type="button"
          onClick={onExploreMenu}
          aria-label="Our menu — scroll to the food catalog"
          title="Our menu"
          animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center rounded-md text-tochi-navy transition-colors hover:text-tochi-green active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green focus-visible:ring-offset-2"
          style={{ width: 'clamp(2.75rem, 6.4svh, 3.5rem)', height: 'clamp(2.75rem, 6.4svh, 3.5rem)' }}>
          
          <CornerRightDown className="h-8 w-8" strokeWidth={2.2} aria-hidden="true" />
        </motion.button>
      </motion.div>
    </section>);

}
