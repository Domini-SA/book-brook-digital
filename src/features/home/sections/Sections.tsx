import { useState } from 'react';

import faqImg from '@/assets/photos/notebook-pen-table.jpg';
import forYouImg from '@/assets/photos/journal-over-shoulder.jpg';
import lapImg from '@/assets/photos/notebook-on-lap.jpg';
import sampleImg from '@/assets/photos/hand-pen-grid-notebook.jpg';
import {
  buy,
  CONTACT,
  faq,
  forYou,
  GAP_MAX,
  hero,
  inside,
  offer,
  PRICE,
  refund,
  sample,
  SAMPLE_PDF,
  sentences,
  workbook,
} from '@/shared/content';
import { ButtonLink, cn, container, FaqList, GapBlank, GapWord, PenNote, Reveal } from '@/shared/design-system';
import { useWord } from '@/shared/word';

/** A palavra da visitante, ou o exemplo. */
const useShownWord = () => useWord() || hero.example;

/** Linhas pautadas da página do workbook. */
function Rules({ n, className }: { n: number; className?: string }) {
  return (
    <span aria-hidden className={cn('block', className)}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="block h-10 border-b border-border-soft" />
      ))}
    </span>
  );
}

/** "A book you finish in your own words." — o workbook aberto (vetor), com a frase do herói já escrita à caneta. */
export function Workbook() {
  const w = useShownWord();
  return (
    <section aria-labelledby="workbook-title" className="border-y-[10px] border-bg bg-surface-alt py-16 md:py-24">
      <div
        className={cn(container, 'grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16')}
      >
        <Reveal className="order-2 lg:order-1">
          <div
            role="img"
            aria-label={workbook.a11y}
            className="grid grid-cols-1 bg-surface shadow-page sm:grid-cols-2 sm:divide-x sm:divide-border-soft"
          >
            <div aria-hidden className="hidden p-6 sm:block md:p-10">
              <p className="text-body-s font-semibold text-text-soft">{workbook.week}</p>
              <p className="mt-2 text-body-s">{workbook.prompt}</p>
              <span className="mt-3 block border-t border-border-soft" />
              {workbook.answers.map((a) => (
                <span
                  key={a}
                  className="block border-b border-border-soft pt-3 pb-1 pen text-[2rem] leading-tight text-pen"
                >
                  {a}
                </span>
              ))}
              <Rules n={5} />
            </div>
            <div aria-hidden className="p-6 md:p-10">
              <p className="display text-[1.75rem] leading-[1.05] md:text-[2.25rem]">{hero.sentence}</p>
              <span className="mt-2 block border-b border-border-soft pb-1 pen text-[2rem] leading-tight break-words text-pen">
                {w}.
              </span>
              <Rules n={5} />
            </div>
          </div>
        </Reveal>
        <Reveal i={1} className="order-1 flex gap-8 lg:order-2">
          <span aria-hidden className="hidden w-3 shrink-0 self-stretch rounded-full bg-pen lg:block" />
          <div>
            <h2 id="workbook-title" className="display text-h2">
              {workbook.title}
            </h2>
            <p className="mt-6 max-w-[28rem] text-body-l">{workbook.body}</p>
            <img
              src={lapImg}
              alt={workbook.photoAlt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="mt-10 aspect-[3/2] w-full max-w-[28rem] object-cover shadow-page"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Uma linha de frase (07): Eczar com lacuna digitável; hover e foco trocam para tinta e mostram o capítulo. */
function SentenceLine({ line, chapter, example }: { line: string; chapter: string; example?: string }) {
  const [value, setValue] = useState(example ?? '');
  return (
    <li className="group inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5 transition-colors duration-(--motion-duration-hover) focus-within:bg-ink focus-within:text-on-ink focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-ink hover:bg-ink hover:text-on-ink">
      <span className="display text-sentence">{line}</span>
      <span className="inline-grid min-w-[4.5em] bg-gap px-2 align-middle">
        <span aria-hidden className="invisible col-start-1 row-start-1 pen text-[2rem] leading-[1.25] whitespace-pre">
          {value || ' '}{' '}
        </span>
        <input
          type="text"
          size={1}
          value={value}
          maxLength={GAP_MAX}
          autoComplete="off"
          spellCheck={false}
          aria-label={inside.inputA11y(line)}
          onChange={(e) => setValue(e.target.value)}
          className="col-start-1 row-start-1 w-full min-w-0 bg-transparent pen text-[2rem] leading-[1.25] text-pen outline-none"
        />
      </span>
      <span className="hidden pen text-[2rem] leading-none text-pen-on-ink group-focus-within:inline group-hover:inline">
        {inside.chapter(chapter)}
      </span>
    </li>
  );
}

/** "Twelve sentences you haven't finished yet." — o sumário em 12 frases em fluxo (sem lista numerada nem cards). */
export function Inside() {
  return (
    <section id="inside" aria-labelledby="inside-title" className="py-16 md:py-28">
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <Reveal as="h2" id="inside-title" className="max-w-[56rem] display text-h2">
            {inside.title}
          </Reveal>
          <Reveal i={1}>
            <PenNote className="max-w-[22rem]">{inside.note}</PenNote>
          </Reveal>
        </div>
        <Reveal i={1}>
          <ul className="-mx-3 mt-10 flex flex-wrap gap-x-3 gap-y-2 md:mt-14">
            {sentences.map((s) => (
              <SentenceLine key={s.line} {...s} />
            ))}
          </ul>
          <p className="mt-10 max-w-[54rem] text-body-s">{inside.body}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Amostra grátis (06): seção de tinta, "decide." à caneta, PDF de 6 páginas sem pedir e-mail. */
export function Sample() {
  return (
    <section id="sample" aria-labelledby="sample-title" className="on-ink bg-bg-ink py-16 text-on-ink md:py-28">
      <div className={cn(container, 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:gap-16')}>
        <Reveal>
          <h2 id="sample-title" className="display text-h2">
            <span className="block max-w-[44rem]">{sample.titleA}</span>
            <GapWord className="mt-3">{sample.word}</GapWord>
          </h2>
          <p className="mt-8 max-w-[34rem] text-body-l">{sample.body}</p>
          <ButtonLink href={SAMPLE_PDF} variant="paper" download className="mt-8">
            {sample.cta}
          </ButtonLink>
          <img
            src={sampleImg}
            alt={sample.photoAlt}
            width={1400}
            height={933}
            loading="lazy"
            decoding="async"
            className="mt-12 aspect-[16/9] w-full max-w-[34rem] object-cover object-[60%_50%]"
          />
        </Reveal>
        <Reveal i={1}>
          <article className="bg-surface p-8 text-ink shadow-page md:p-12">
            <p className="text-body-s font-semibold text-text-soft">{sample.page.kicker}</p>
            <h3 className="mt-3 display text-h3">{sample.page.title}</h3>
            <p className="mt-5 text-body-s">{sample.page.body}</p>
            <p className="mt-6 text-body-s text-text-soft">{sample.page.number}</p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/** Para quem é (06): a frase grande e o aviso à caneta de que é um livro, não terapia. */
export function ForYou() {
  return (
    <section aria-label={forYou.text} className="bg-surface py-20 md:py-32">
      <div className={cn(container, 'text-center')}>
        <Reveal as="p" className="mx-auto max-w-[66rem] display text-h2">
          {forYou.text}
        </Reveal>
        <Reveal i={1}>
          <PenNote className="mx-auto mt-10 max-w-[48rem] text-pen">{forYou.note}</PenNote>
        </Reveal>
        <Reveal i={2}>
          <img
            src={forYouImg}
            alt={forYou.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mx-auto mt-12 aspect-[4/3] w-full max-w-[56rem] object-cover object-[50%_55%] shadow-page sm:aspect-[2/1] md:mt-16"
          />
        </Reveal>
      </div>
    </section>
  );
}

/** Oferta (06): as duas capas retas e "Both books, for [US$27]." */
export function Offer() {
  const w = useShownWord();
  return (
    <section id="offer" aria-labelledby="offer-title" className="py-16 md:py-28">
      <div className={cn(container, 'grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16')}>
        <Reveal>
          <div role="img" aria-label={offer.covers} className="flex justify-center gap-4 sm:gap-8 lg:justify-start">
            <div
              aria-hidden
              className="flex aspect-[5/7] w-[46%] max-w-[20rem] flex-col bg-bg-ink p-4 text-on-ink shadow-page sm:p-7"
            >
              <p className="display text-[clamp(1.375rem,0.9rem+2vw,3.25rem)] leading-[1.05]">{offer.bookCover}</p>
              <GapBlank className="mt-[8%] h-[12%] w-[60%]" />
              <p className="mt-auto text-[0.875rem] font-semibold sm:text-body-s">{offer.bookFoot}</p>
            </div>
            <div
              aria-hidden
              className="flex aspect-[5/7] w-[46%] max-w-[20rem] flex-col bg-surface p-4 shadow-page sm:p-7"
            >
              <p className="display text-[clamp(1.125rem,0.8rem+1.3vw,2.25rem)] leading-[1.05]">{hero.sentence}</p>
              <span className="mt-4 block border-b-2 border-ink pb-1 pen text-[2rem] leading-tight break-words text-pen">
                {w}.
              </span>
              <p className="mt-auto text-[0.875rem] font-semibold sm:text-body-s">{offer.workbookFoot}</p>
            </div>
          </div>
        </Reveal>
        <Reveal i={1}>
          <h2 id="offer-title" className="display text-h1">
            <span className="block">{offer.titleA}</span>
            <span className="mt-2 flex flex-wrap items-baseline gap-x-[0.2em]">
              {offer.titleB}
              <span className="bg-gap px-[0.2em] text-price-l">{PRICE}</span>
              <span>.</span>
            </span>
          </h2>
          <p className="mt-8 max-w-[32rem] text-body-s">{offer.ebook}</p>
          <p className="mt-4 max-w-[32rem] text-body-s">{offer.workbook}</p>
          <ButtonLink href="/checkout" className="mt-8">
            {buy.both}
          </ButtonLink>
          <p className="mt-5 max-w-[32rem] text-body-s">{offer.payment}</p>
          <PenNote className="mt-6">{offer.note}</PenNote>
        </Reveal>
      </div>
    </section>
  );
}

/** Reembolso (06): "Changed your mind within 14 days? You get [all US$27 back.]" */
export function Refund() {
  return (
    <section aria-labelledby="refund-title" className="on-ink bg-bg-ink py-16 text-on-ink md:py-28">
      <div
        className={cn(container, 'grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:gap-16')}
      >
        <Reveal>
          <h2 id="refund-title" className="display text-h2">
            <span className="block max-w-[40rem]">{refund.title}</span>
            <GapWord className="mt-3">{refund.word}</GapWord>
          </h2>
        </Reveal>
        <Reveal i={1}>
          <p className="max-w-[30rem] text-body-l">{refund.body}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Perguntas (06): "Questions, answered." */
export function Faq() {
  const [a, , c] = faq.body;
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 md:py-28">
      <div className={cn(container, 'grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16')}>
        <Reveal>
          <h2 id="faq-title" className="display text-h2">
            {faq.title}
          </h2>
          <p className="mt-6 max-w-[22rem] text-body-s">
            {a}
            <a href={`mailto:${CONTACT}`} className="underline underline-offset-4">
              {CONTACT}
            </a>
            {c}
          </p>
          <img
            src={faqImg}
            alt={faq.photoAlt}
            width={683}
            height={1024}
            loading="lazy"
            decoding="async"
            className="mt-10 hidden aspect-[4/5] w-full max-w-[22rem] object-cover object-[50%_60%] shadow-page lg:block"
          />
        </Reveal>
        <Reveal i={1}>
          <FaqList items={faq.items} className="border-t-2 border-border lg:border-t-0" />
        </Reveal>
      </div>
    </section>
  );
}
