import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

export type Variant = 'primary' | 'paper' | 'quiet';

/*
 * Button (07): recorte reto de papel (raio 2), 56 px de altura. Primary = tinta (hover marrom, pressionado preto);
 * Paper = branco sobre tinta; Quiet = texto com sublinhado. Loading: anel parado + texto (nada gira em loop).
 */
const base =
  'inline-flex min-h-14 items-center justify-center gap-2.5 rounded-sm px-6 text-center font-sans text-button font-semibold whitespace-nowrap select-none transition-colors duration-(--motion-duration-hover) ease-(--motion-ease-standard) disabled:pointer-events-none aria-disabled:pointer-events-none';

export const buttonVariants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-on-disabled',
  paper: 'bg-surface text-ink hover:bg-surface-alt active:bg-disabled disabled:bg-disabled disabled:text-on-disabled',
  quiet: 'min-h-11 px-0 underline decoration-1 underline-offset-[6px] hover:decoration-2',
};

/** Anel de "carregando", parado (07: Loading = anel + texto). */
export function Ring({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-4 shrink-0 rounded-full border-2 border-current border-r-transparent',
        className,
      )}
    />
  );
}

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, buttonVariants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Ring />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, buttonVariants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
