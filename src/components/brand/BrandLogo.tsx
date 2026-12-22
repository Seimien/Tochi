import React from 'react';
import { ForkIcon, KnifeIcon } from './CutleryIcons';

type LogoSize = 'sm' | 'md' | 'lg';
type LogoTone = 'dark' | 'light';

interface BrandLogoProps {
  size?: LogoSize;
  tone?: LogoTone;
  /** stacked: EXCLUSIVE below; inline: EXCLUSIVE beside TOCHI; none: TOCHI only */
  exclusive?: 'none' | 'stacked' | 'inline';
  className?: string;
  style?: React.CSSProperties;
}

const sizeStyles: Record<LogoSize, {word: string;sub: string;}> = {
  sm: { word: 'text-[15px]', sub: 'text-[10px]' },
  md: { word: 'text-[22px]', sub: 'text-[10px]' },
  lg: { word: 'text-[30px] md:text-[36px]', sub: 'text-[11px]' }
};

/**
 * Wordmark: knife + TOCHI + fork set tight as a single lockup.
 * Icons are em-based so they always match the cap height of the type.
 */
export function BrandLogo({
  size = 'md',
  tone = 'dark',
  exclusive = 'none',
  className = '',
  style
}: BrandLogoProps) {
  const s = sizeStyles[size];
  const wordColor = tone === 'dark' ? 'text-tochi-navy' : 'text-white';
  const subColor = tone === 'dark' ? 'text-tochi-navy/60' : 'text-white/60';

  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <span
        className={`inline-flex items-center ${s.word} font-bold leading-none ${wordColor}`}
        style={style}>
        
        <KnifeIcon className="h-[0.98em] w-[0.36em] text-tochi-green" />
        <span className="mx-[0.1em] tracking-[0.06em]">TOCHI</span>
        <ForkIcon className="h-[0.98em] w-[0.4em] text-tochi-green" />
        {exclusive === 'inline' &&
        <span className={`ml-2 text-[0.72em] font-medium tracking-[0.2em] ${subColor}`}>
            EXCLUSIVE
          </span>
        }
      </span>
      {exclusive === 'stacked' &&
      <span className={`mt-1.5 ${s.sub} font-medium uppercase tracking-[0.42em] ${subColor}`}>
          Exclusive
        </span>
      }
    </span>);

}