import { notFound } from '@/shared/content';
import { ButtonLink, GapWord, ShortPage } from '@/shared/design-system';

/** 404 (06): "This page is [still blank.]" e o caminho de volta para a frase. `noindex` é marcado no App. */
export function NotFoundPage() {
  return (
    <ShortPage>
      <ShortPage.Item as="h1" className="max-w-[56rem] display text-h1">
        <span className="block">{notFound.titleA}</span>
        <GapWord className="mt-3">{notFound.word}</GapWord>
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-8 max-w-[36rem] text-body-l">
        {notFound.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/">{notFound.cta}</ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}
