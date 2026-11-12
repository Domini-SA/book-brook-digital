import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

// FAQ item (07): pergunta em Eczar, régua de tinta de 2 px embaixo, "+" vira "−"; aberto ganha fundo branco.
// Abre com clique, Enter e espaço (é um <button>, aria-expanded).
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div
      className={cn(
        'border-b-2 border-border transition-colors duration-(--motion-duration-hover)',
        open && 'bg-surface',
      )}
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-[5.5rem] w-full items-center justify-between gap-6 px-4 py-5 text-left display text-[1.5rem] leading-tight md:px-6 md:text-[1.75rem]"
        >
          {q}
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-ink" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1.5px)] w-[3px] bg-ink"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.reflow, ease: easing.standard }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.reflow, ease: easing.standard }}
          >
            <p className="max-w-[48rem] px-4 pb-6 text-body md:px-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ com o primeiro item aberto (06). Vários podem ficar abertos. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className={className}>
      {items.map((it, i) => (
        <FaqItem
          key={it.q}
          q={it.q}
          a={it.a}
          open={open.has(i)}
          onToggle={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
    </div>
  );
}
