import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform.
export const duration = {
  hover: 0.16, // linha de frase vira tinta, barra fixa
  reflow: 0.18, // a lacuna se ajusta ao texto
  enter: 0.48, // entrada de seção
  write: 1.2, // o exemplo "my ambition" se escreve, em 11 passos
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

// Entrada de seção: sobe 24 px e aparece em 480 ms, uma vez (07).
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.enter, ease: easing.standard, delay: i * 0.06 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.reflow, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.hover, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.enter, ease: easing.standard } },
};
