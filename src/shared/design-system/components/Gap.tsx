import type { ReactNode } from 'react';

import { cn } from '../cn';

/*
 * Lacuna (07, assinatura): retângulo branco, reto, com a palavra à caneta (Mansalva azul). Aqui, a versão estática
 * (títulos com a palavra já escrita: "decide.", "ready.", "still blank."). A lacuna digitável é o GapInput do herói.
 */
export function GapWord({
  children,
  className,
  size = 'word',
}: {
  children?: ReactNode;
  className?: string;
  /** word = Pen/Word (herói, títulos); note = Pen/Note (linhas, fitas). */
  size?: 'word' | 'note';
}) {
  return (
    <span
      className={cn(
        'inline-block bg-gap align-baseline pen text-pen',
        size === 'word' ? 'px-[0.3em] py-[0.08em] text-pen-word' : 'px-2 text-pen-note leading-none',
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Lacuna vazia (fitas, rodapé, capa): só o retângulo branco. */
export function GapBlank({ className }: { className?: string }) {
  return <span aria-hidden className={cn('inline-block h-[0.9em] w-[3.2em] bg-gap align-[-0.1em]', className)} />;
}

/** Nota à caneta (07: Pen/Note, nunca abaixo de 32 px). */
export function PenNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('pen text-pen-note', className)}>{children}</p>;
}

/** Seta à caneta da nota do herói: curva que desce e aponta para a frase. */
export function PenArrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 200" className={cn('overflow-visible', className)} fill="none">
      <path
        d="M128 4c28 40 22 120-108 168"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M44 150 18 173l34 9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
