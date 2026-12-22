import { useState } from 'react';
import { ForkIcon, KnifeIcon } from './brand/CutleryIcons';

interface FoodImageProps {
  src: string | null;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  fallbackTone?: 'navy' | 'light';
}

export function FoodImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTone = 'navy'
}: FoodImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  const fallbackClasses =
  fallbackTone === 'navy' ?
  'bg-tochi-navy-light text-white/45' :
  'bg-tochi-soft text-tochi-navy/40';

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showFallback ?
      <div
        role="img"
        aria-label={`${alt} — photo coming soon`}
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 ${fallbackClasses}`}>
        
          <span className="flex items-center gap-1">
            <KnifeIcon className="h-6 w-6" />
            <ForkIcon className="h-6 w-6" />
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
            Photo coming soon
          </span>
        </div> :

      <>
          {!loaded &&
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${
          fallbackTone === 'navy' ? 'bg-tochi-navy-light' : 'bg-tochi-soft'}`
          } />

        }
          <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'}`
          } />
        
        </>
      }
    </div>);

}
