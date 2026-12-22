import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { heroDishes } from '../../data/menu';

const INTERVAL_MS = 3400;
const STEP_DEGREES = 360 / 3;

/** Arc spanning -130° → -50° (centred on the top) at radius 44 in a 100×100 box */
const ARC_PATH = 'M21.72 16.3 A44 44 0 0 1 78.28 16.3';

const spring = { type: 'spring', stiffness: 60, damping: 16, mass: 1 } as const;

export function HeroFoodOrbit() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const count = heroDishes.length;
  const active = (step % count + count) % count;

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setStep((s) => s + 1), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const transition = reduceMotion ? { duration: 0 } : spring;

  return (
    <div
      className="relative aspect-square"
      style={{ width: 'min(84cqh, 78cqw, 400px)' }}
      role="img"
      aria-label={`Rotating showcase of Nigerian dishes. Now showing ${heroDishes[active].name}.`}>
      
      {/* Soft halo */}
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-white/10" />

      {/* Central photograph */}
      <div className="absolute inset-[19%] overflow-hidden rounded-full bg-tochi-green-dark shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] ring-[3px] ring-white/80">
        <AnimatePresence initial={false}>
          <motion.img
            key={heroDishes[active].id}
            src={heroDishes[active].image}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover" />
          
        </AnimatePresence>
      </div>

      {/* Three orbiting arcs — top: active, lower-right: next, lower-left: previous */}
      {heroDishes.map((dish, index) => {
        const angle = STEP_DEGREES * index - STEP_DEGREES * step;
        const isActive = index === active;
        return (
          <motion.div
            key={dish.id}
            aria-hidden="true"
            className="absolute inset-0"
            initial={false}
            animate={{ rotate: angle }}
            transition={transition}>
            
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
              <motion.path
                d={ARC_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeLinecap="round"
                initial={false}
                animate={{ opacity: isActive ? 1 : 0.38, strokeWidth: isActive ? 2.4 : 1.3 }}
                transition={{ duration: reduceMotion ? 0 : 0.6 }} />
              
            </svg>
            <div className="absolute left-1/2 top-[6%] aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2">
              <motion.div
                className="h-full w-full overflow-hidden rounded-full bg-tochi-green-dark ring-2 ring-white"
                initial={false}
                animate={{
                  rotate: -angle,
                  scale: isActive ? 1.12 : 0.86,
                  opacity: isActive ? 1 : 0.6
                }}
                transition={transition}>
                
                <img
                  src={dish.image}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover" />
                
              </motion.div>
            </div>
          </motion.div>);

      })}
    </div>);

}
