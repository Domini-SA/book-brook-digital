import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { BRAND, checkout, PRICE, PRODUCT_SLUG } from '@/shared/content';
import { Button, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06, 7 estados). À esquerda, o pedido no açafrão ("Finish the Sentence … for [US$27]."); à direita,
 * "Pay with card" no branco. O cartão é digitado na página hospedada da 2thx (Dominipay/Stripe Connect), então os
 * estados de campo do 06 (preenchendo, validação) ficam lá; aqui: pronto · processando (sem clique duplo) ·
 * recusado (?payment=declined) · erro de rede · sucesso = /thanks?ref=… No mobile o pedido vira faixa recolhível.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [open, setOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, PRODUCT_SLUG);
    try {
      window.location.assign(await startCheckout(PRODUCT_SLUG, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
      <div className="bg-bg px-6 pt-6 pb-6 md:px-10 md:pt-10 lg:pr-16 lg:pl-[max(4rem,calc(50vw-41rem))]">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Link href="/" className="inline-flex min-h-11 items-center text-nav font-semibold">
            {BRAND}
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center text-body-s underline underline-offset-4">
            {checkout.back}
          </Link>
        </div>
        <p className="mt-8 display text-h2 md:mt-16">{checkout.product}</p>
        <button
          type="button"
          className="mt-4 flex min-h-12 w-full items-center justify-between border-y-2 border-ink text-body font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="order-summary"
          onClick={() => setOpen((o) => !o)}
        >
          {checkout.showOrder}
          <span aria-hidden className={cn('transition-transform', open && 'rotate-180')}>
            ▾
          </span>
        </button>
        <div id="order-summary" className={cn('md:block', !open && 'hidden')}>
          <p className="mt-6 max-w-[26rem] text-body-s">{checkout.summary}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-[0.2em] display text-h2">
            {checkout.for}
            <span className="bg-gap px-[0.2em]">{PRICE}</span>
            <span>.</span>
          </p>
        </div>
      </div>

      <div className="bg-surface px-6 pt-8 pb-16 md:px-10 md:pt-24 lg:pr-[max(4rem,calc(50vw-41rem))] lg:pl-16">
        <div className="max-w-[28rem]">
          <h1 className="display text-h3">{checkout.title}</h1>
          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.reflow, ease: easing.standard }}
              >
                <div className="mt-6 border-2 border-error px-4 py-3 text-body-s text-error">
                  <p className="font-semibold">{alert.title}</p>
                  <p>{alert.body}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-6 text-body-s text-text-soft">{checkout.body}</p>
          <Button onClick={pay} loading={busy} className="mt-8 w-full">
            <span role={busy ? 'status' : undefined}>
              {busy ? checkout.processing : state === 'idle' ? checkout.pay : checkout.retry}
            </span>
          </Button>
          <p className="mt-5 text-body-s text-text-soft">{checkout.secure}</p>
          <p className="mt-3 text-body-s text-text-soft">
            {checkout.terms[0]}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/refund" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
        </div>
      </div>
    </main>
  );
}
