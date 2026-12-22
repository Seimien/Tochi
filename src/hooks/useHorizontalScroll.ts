import { useCallback, useEffect, useRef, useState } from 'react';

interface HorizontalScrollState {
  /** Visible fraction of total content width (0–1) */
  ratio: number;
  /** Scroll position as a fraction of scrollable distance (0–1) */
  progress: number;
  canPrev: boolean;
  canNext: boolean;
}

export function useHorizontalScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<HorizontalScrollState>({
    ratio: 1,
    progress: 0,
    canPrev: false,
    canNext: false
  });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const max = Math.max(0, scrollWidth - clientWidth);
    setState({
      ratio: scrollWidth > 0 ? Math.min(1, clientWidth / scrollWidth) : 1,
      progress: max > 0 ? Math.min(1, Math.max(0, scrollLeft / max)) : 0,
      canPrev: scrollLeft > 4,
      canNext: scrollLeft < max - 4
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', measure);
      observer.disconnect();
    };
  }, [measure]);

  const scrollByPage = useCallback((direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  return { ref, ...state, scrollByPage };
}