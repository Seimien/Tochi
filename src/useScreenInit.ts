import { useMemo } from 'react';

interface ScreenInit {
  scrollTo?: string;
  detailId?: string;
  seedBasket?: 'filled' | 'empty';
  basketOpen?: boolean;
  basketStep?: 'handoff';
}

const previewStates: Record<string, ScreenInit> = {
  scr_56zvqk: { scrollTo: 'menu' },
  scr_r31con: { scrollTo: 'menu', detailId: 'M009' },
  scr_khcxtf: { scrollTo: 'menu', detailId: 'M024', seedBasket: 'filled' },
  scr_xaf9am: { scrollTo: 'menu', basketOpen: true, seedBasket: 'filled' },
  scr_q7jogh: { scrollTo: 'menu', basketOpen: true, seedBasket: 'empty' },
  scr_obelia: { scrollTo: 'menu', basketOpen: true, basketStep: 'handoff', seedBasket: 'filled' }
};

export function useScreenInit() {
  return useMemo(() => {
    if (typeof window === 'undefined') return {};
    const screenId = new URLSearchParams(window.location.search).get('mp_screen');
    if (!screenId) return {};
    return previewStates[screenId] ?? {};
  }, []);
}
