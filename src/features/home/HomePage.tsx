import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { Faq, ForYou, Inside, Offer, Refund, Sample, Workbook } from './sections/Sections';

// Ordem do 04/06: herói (com fitas) → workbook aberto → sumário em 12 frases → amostra → para quem é → oferta →
// reembolso → perguntas → rodapé.
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <Workbook />
        <Inside />
        <Sample />
        <ForYou />
        <Offer />
        <Refund />
        <Faq />
      </main>
      <StickyBuyBar watch={['#hero-buy']} />
    </>
  );
}
