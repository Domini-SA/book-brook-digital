import { useSyncExternalStore } from 'react';

import { GAP_MAX } from './content';

/*
 * A palavra que a visitante digita na lacuna do herói. Fica só na memória desta aba (03/08: nada é enviado nem
 * salvo — nem localStorage). O workbook aberto e a oferta repetem a palavra; sem palavra, mostram o exemplo.
 */
let current = '';
const listeners = new Set<() => void>();

export const clampWord = (s: string) => s.replace(/\s+/g, ' ').slice(0, GAP_MAX);

export const word = {
  get: () => current,
  set: (s: string) => {
    current = clampWord(s);
    listeners.forEach((l) => l());
  },
};

export function useWord() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => '',
  );
}
