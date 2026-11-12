import { useEffect } from 'react';

import { readSession, writeSession } from '@/features/access/session';
import { readOrder } from '@/features/checkout/api';
import { DEMO_EMAIL, thanks } from '@/shared/content';
import { ButtonLink, GapWord, PenNote, ShortPage } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): "Thank you. Your files are [ready.]", aviso do e-mail com recibo e link (24 h), "Open my library" e a
 * nota à caneta. Só afirma pagamento quando o provedor devolve a referência (?ref=); a liberação real vem do webhook.
 * Sem ref: "No order found." Demonstração: /thanks?ref=BD-DEMO.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const order = readOrder();
  const paid = Boolean(ref && (ref === 'BD-DEMO' || order?.id === ref));

  // Pagamento confirmado: a biblioteca abre neste navegador (simulação do link assinado).
  useEffect(() => {
    if (paid && !readSession()) writeSession(DEMO_EMAIL);
  }, [paid]);

  if (!paid) {
    return (
      <ShortPage>
        <ShortPage.Item as="h1" className="max-w-[56rem] display text-h1">
          <span className="block">{thanks.none.titleA}</span>
          <GapWord className="mt-3">{thanks.none.word}</GapWord>
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-8 max-w-[40rem] text-body-l">
          <span role="status">{thanks.none.body}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-8 flex flex-wrap items-center gap-6">
          <ButtonLink href="/access">{thanks.none.cta}</ButtonLink>
          <ButtonLink href="/" variant="quiet">
            {thanks.none.back}
          </ButtonLink>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  return (
    <ShortPage>
      <ShortPage.Item as="p" className="text-body-s font-semibold">
        {thanks.order(ref!)}
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 max-w-[64rem] display text-h1">
        <span className="block">{thanks.titleA}</span>
        <GapWord className="mt-3">{thanks.word}</GapWord>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-8 max-w-[40rem] text-body-l">
        <span role="status">{thanks.body(readSession()?.email)}</span>
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/access">{thanks.cta}</ButtonLink>
      </ShortPage.Item>
      <ShortPage.Item>
        <PenNote className="mt-8">{thanks.note}</PenNote>
      </ShortPage.Item>
    </ShortPage>
  );
}
