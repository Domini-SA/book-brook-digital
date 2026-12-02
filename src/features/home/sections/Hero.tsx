import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';

import heroImg from '@/assets/photos/hero-writing-notebook.jpg';
import { buy, GAP_MAX, hero } from '@/shared/content';
import { ButtonLink, cn, container, GapBlank, PenArrow, PenNote } from '@/shared/design-system';
import { duration } from '@/shared/motion/tokens';
import { useWord, word } from '@/shared/word';

const STEPS = hero.example.length; // 11 letras: steps(11, end) em 1,2 s (07)

/*
 * Lacuna do herói (07, assinatura): retângulo branco que cresce com o texto, palavra à caneta.
 *  - inicial: o exemplo "my ambition" se escreve uma vez, letra a letra, com cursor parado no fim;
 *  - foco: o exemplo some e a visitante escreve a própria palavra (até 24 caracteres; nada é enviado nem salvo);
 *  - reduzir movimento: o exemplo já aparece inteiro.
 * O cursor desenhado não pisca (regra do molde: nada pisca nem fica em loop).
 */
function GapInput() {
  const value = useWord();
  const reduce = useReducedMotion();
  const [touched, setTouched] = useState(false);
  const [typed, setTyped] = useState(0);
  const hint = useId();
  const shown = reduce ? STEPS : typed;

  useEffect(() => {
    if (reduce || touched) return;
    let n = 0;
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      timer = window.setInterval(
        () => {
          n += 1;
          setTyped(n);
          if (n >= STEPS) window.clearInterval(timer);
        },
        (duration.write * 1000) / STEPS,
      );
    }, 500);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [reduce, touched]);

  const showExample = !touched && !value;
  const sizer = showExample ? hero.example : value;

  return (
    <span className="relative inline-grid min-w-[3em] bg-gap px-[0.22em] align-baseline transition-[outline-color] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-focus">
      {/* Medidor invisível: dá a largura da lacuna (cresce com o texto). */}
      <span aria-hidden className="invisible col-start-1 row-start-1 pen text-pen-word whitespace-pre">
        {sizer || ' '}{' '}
      </span>
      <input
        type="text"
        size={1}
        value={value}
        maxLength={GAP_MAX}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label={hero.a11y(value)}
        aria-describedby={hint}
        onFocus={() => setTouched(true)}
        onChange={(e) => word.set(e.target.value)}
        className="col-start-1 row-start-1 w-full min-w-0 bg-transparent pen text-pen-word text-pen caret-pen outline-none"
      />
      {showExample && (
        <span
          aria-hidden
          className="pointer-events-none col-start-1 row-start-1 pen text-pen-word whitespace-pre text-pen"
        >
          {hero.example.slice(0, shown)}
          <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] bg-pen" />
        </span>
      )}
      <span id={hint} className="sr-only">
        {hero.limit}
      </span>
    </span>
  );
}

/** Fitas de frases (07): tiras de tinta com uma lacuna. Deslizam com a rolagem; com "reduzir movimento", paradas. */
function Ribbons({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const right = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const r = hero.ribbons;
  const ribbon = (text: string, cls?: string) => (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-3 bg-ribbon px-5 py-3 text-strip font-semibold whitespace-nowrap text-on-ink',
        cls,
      )}
    >
      {text}
      <GapBlank className="h-6 w-20" />
      <span>.</span>
    </span>
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-6 md:bottom-10">
      <motion.div style={reduce ? undefined : { x: left }} className="flex gap-[14vw] pl-[2vw]">
        {ribbon(r[0]!, '-ml-24')}
        {ribbon(r[2]!, 'mt-2')}
        {ribbon(r[4]!)}
      </motion.div>
      <motion.div style={reduce ? undefined : { x: right }} className="mt-4 flex gap-[18vw] pl-[20vw]">
        {ribbon(r[1]!)}
        {ribbon(r[3]!, 'mt-3')}
        {ribbon(r[5]!)}
      </motion.div>
    </div>
  );
}

/*
 * Herói (06): "I'm done apologizing for [lacuna]." em Eczar, nota à caneta com seta, a linha do produto e
 * "Buy both, US$27". A frase é HTML desde o início (LCP); a compra nunca depende de digitar na lacuna.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} id="hero" aria-labelledby="hero-title" className="relative overflow-hidden pb-48 md:pb-56">
      <div
        className={cn(
          container,
          'grid gap-8 pt-6 md:pt-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]',
        )}
      >
        <h1 id="hero-title" className="display text-display">
          {hero.lines.slice(0, 2).map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
          <span className="flex flex-wrap items-baseline gap-x-[0.12em]">
            <span>{hero.lines[2]}</span>
            <span className="inline-flex items-baseline gap-x-[0.08em]">
              <GapInput />
              <span>.</span>
            </span>
          </span>
        </h1>

        <div className="flex flex-col gap-6 lg:justify-between lg:pt-6">
          <div className="relative hidden lg:block">
            <PenNote className="max-w-[20rem]">{hero.note}</PenNote>
            <PenArrow className="mt-1 ml-[-3.5rem] h-[11rem] w-[8rem] text-ink" />
          </div>
          <PenNote className="-mt-2 lg:hidden">{hero.note}</PenNote>
          <img
            src={heroImg}
            alt={hero.photoAlt}
            width={1800}
            height={1200}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="aspect-[4/3] w-full max-w-[28rem] object-cover object-[45%_40%] shadow-page lg:max-w-none"
          />
          <div className="lg:pb-4">
            <p className="max-w-[20rem] text-body font-semibold">{hero.product}</p>
            <ButtonLink id="hero-buy" href="/checkout" className="mt-5">
              {buy.both}
            </ButtonLink>
          </div>
        </div>
      </div>
      <Ribbons target={ref} />
    </section>
  );
}
