import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn, container, PenNote } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

// Nav (07). Desktop: marca, What's inside, Free sample, Questions e "Buy, US$27" sublinhado.
// Mobile: marca, Buy e Menu (com borda); o menu abre em tinta com os itens em Eczar, nota à caneta e o botão de compra.
export function Nav() {
  const { path } = useLocation();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  // Na home as âncoras rolam; nas outras páginas voltam para a home na seção certa.
  const anchor = (id: string) => (path === '/' ? `#${id}` : `/#${id}`);
  const items = [
    { href: anchor('inside'), label: nav.inside },
    { href: anchor('sample'), label: nav.sample },
    { href: anchor('faq'), label: nav.faq },
  ];
  const link = 'inline-flex min-h-11 items-center text-nav font-semibold underline-offset-[6px] hover:underline';

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4 md:min-h-[4.5rem]')}>
        <Link href="/" aria-label={nav.home} className="inline-flex min-h-11 items-center text-nav font-semibold">
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {items.map((it) => (
              <li key={it.href}>
                <a href={it.href} className={link}>
                  {it.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/checkout" className={cn(link, 'underline decoration-1 hover:decoration-2')}>
                {nav.buy}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <Link href="/checkout" className={cn(link, 'underline decoration-1')}>
            {nav.buyShort}
          </Link>
          <button
            ref={toggle}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border-2 border-ink px-3 text-nav font-semibold"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : path)}
          >
            {open ? nav.close : nav.menu}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="on-ink fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg-ink text-on-ink md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.reflow, ease: easing.standard }}
          >
            <div className={cn(container, 'flex flex-col pt-6 pb-10')}>
              <ul>
                {items.map((it) => (
                  <li key={it.href}>
                    <a href={it.href} onClick={close} className="flex min-h-[3.75rem] items-center display text-[2rem]">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
              <PenNote className="mt-6 text-pen-on-ink">{nav.menuNote}</PenNote>
              <ButtonLink href="/checkout" variant="paper" className="mt-6 self-start" onClick={close}>
                {nav.menuCta}
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
