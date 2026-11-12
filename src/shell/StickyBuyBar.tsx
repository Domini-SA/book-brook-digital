import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Barra fixa de compra (07, só mobile): tinta, "Ebook + workbook / US$27, one time" + "Buy both". Sobe da base em
 * 160 ms quando o botão do herói sai de vista; some quando o rodapé entra e quando um campo está com foco (teclado).
 */
export function StickyBuyBar({ watch }: { watch: string[] }) {
  const [show, setShow] = useState(false);
  const [typing, setTyping] = useState(false);
  const reduce = useReducedMotion();
  const key = watch.join(',');

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting || e.boundingClientRect.top > 0));
      setShow(![...visible.values()].some(Boolean));
    });
    [...key.split(','), 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, [key]);

  useEffect(() => {
    const on = (e: FocusEvent) => setTyping(e.target instanceof HTMLInputElement);
    const off = () => setTyping(false);
    window.addEventListener('focusin', on);
    window.addEventListener('focusout', off);
    return () => {
      window.removeEventListener('focusin', on);
      window.removeEventListener('focusout', off);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && !typing && (
        <motion.div
          className="on-ink fixed inset-x-0 bottom-0 z-40 bg-bg-ink text-on-ink md:hidden"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.hover, ease: easing.standard }}
        >
          <div className="flex min-h-[4.5rem] items-center justify-between gap-4 px-6 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <p className="text-body-s">
              <span className="block font-semibold">{stickyBar.title}</span>
              <span className="block">{stickyBar.price}</span>
            </p>
            <ButtonLink href="/checkout" variant="paper" className="min-h-12">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
