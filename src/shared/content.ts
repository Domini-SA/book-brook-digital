/*
 * Todo o texto do site (en-US). Componentes não têm string solta.
 * FICTÍCIO: preço, reembolso, contato, tamanhos de arquivo, pedido de demonstração e textos legais — o 09 deixa
 * produto, formato, preço e reembolso com o cliente ("Cliente"). Revisar antes de publicar.
 */
export const BRAND = 'Book Bloom Digital';
export const DOMAIN = 'bookbloomdigital.com';
export const PRODUCT = 'Finish the Sentence';
export const PRODUCT_SLUG = 'finish-the-sentence';
// FICTÍCIO: US$27, pagamento único (09). Manter igual a PRICES em server/checkout.mjs.
export const PRICE_VALUE = 27;
export const PRICE = `US$${PRICE_VALUE}`;
export const PRICE_CENTS = `US$${PRICE_VALUE.toFixed(2)}`;
// FICTÍCIO: reembolso de 14 dias (09).
export const REFUND_DAYS = 14;
export const CONTACT = 'hello@bookbloomdigital.com';
export const DEMO_EMAIL = 'maya@inbox.co';
/** Limite da lacuna (04): 24 caracteres. */
export const GAP_MAX = 24;
export const SAMPLE_PDF = '/samples/finish-the-sentence-sample.pdf';

export const nav = {
  brand: BRAND,
  home: `${BRAND}, home`,
  skip: 'Skip to content',
  inside: "What's inside",
  sample: 'Free sample',
  faq: 'Questions',
  buy: `Buy, ${PRICE}`,
  buyShort: 'Buy',
  menu: 'Menu',
  close: 'Close',
  menuNote: `one payment, ${REFUND_DAYS}-day refund.`,
  menuCta: `Buy both, ${PRICE}`,
};

export const buy = {
  both: `Buy both, ${PRICE}`,
  opening: 'Opening checkout…',
};

/** A frase do herói, quebrada em linhas inteiras (07: a frase quebra sempre em linhas inteiras). */
export const hero = {
  lines: ["I'm done", 'apologizing', 'for'],
  sentence: "I'm done apologizing for",
  example: 'my ambition',
  label: 'Finish the sentence',
  a11y: (word: string) => `I'm done apologizing for ${word || '…'}.`,
  limit: `${GAP_MAX} characters is the limit. It stays in your browser.`,
  note: 'go on. only your browser sees this.',
  photoAlt: 'A woman writing with a pen in an open notebook on her lap.',
  product: `${PRODUCT}: an ebook and a 12-week workbook you write in.`,
  ribbons: [
    'I keep saying yes to',
    'My body has been telling me',
    'I can ask for',
    'Rest, for me, is',
    'The voice in my head sounds like',
    'A year from now, I’ll',
  ],
};

export const workbook = {
  week: 'Week 1 · Apology',
  prompt: 'Where did you say sorry this week when nothing was wrong?',
  answers: ['at the pharmacy. twice.', 'to my sister. for nothing.'],
  title: 'A book you finish in your own words.',
  body: 'Each chapter of the ebook opens with an unfinished sentence. The workbook gives you the pages to finish it, one week at a time, with a pen and no one watching.',
  a11y: 'An open workbook: week 1 on the left, the sentence finished in pen on the right.',
  photoAlt: 'Close-up of a hand writing in a lined notebook resting on a knee.',
};

/** FICTÍCIO: as 12 frases e o nome curto de cada capítulo (09: lista final em aberto). */
export const sentences: { line: string; chapter: string; example?: string }[] = [
  { line: "I'm done apologizing for", chapter: 'Apology' },
  { line: 'I keep saying yes to', chapter: 'Boundaries', example: 'everyone' },
  { line: 'The voice in my head sounds like', chapter: 'Inner voice' },
  { line: 'My body has been telling me', chapter: 'Body' },
  { line: 'Money, to me, means', chapter: 'Money' },
  { line: 'I quietly stopped wanting', chapter: 'Desire' },
  { line: "I'm tired of carrying", chapter: 'Load' },
  { line: 'My ambition looks like', chapter: 'Ambition' },
  { line: 'I can ask for', chapter: 'Asking' },
  { line: 'Rest, for me, is', chapter: 'Rest', example: 'a nap, guilt-free' },
  { line: "If no one were watching, I'd", chapter: 'Freedom' },
  { line: "A year from now, I'll", chapter: 'Next year' },
];

export const inside = {
  title: "Twelve sentences you haven't finished yet.",
  note: 'each one opens a chapter and a week of pages.',
  chapter: (name: string) => `ch. ${name}`,
  inputA11y: (line: string) => `Finish the sentence: ${line}`,
  body: 'The ebook has 12 chapters, one per sentence: PDF and EPUB, about 140 pages. The workbook has 12 weeks of pages to write in, as a printable PDF of 96 pages, with the wheel of 8 life areas: work, money, body, rest, love, friends, growth and joy.',
};

export const sample = {
  titleA: 'Read six pages before you',
  word: 'decide.',
  body: 'The free sample is the introduction and the opening of chapter one, as a 6-page PDF. No email needed.',
  cta: 'Download the free sample (PDF)',
  photoAlt: 'A hand holding a pen over a page of handwritten notes, in low light.',
  downloading: 'Downloading…',
  failed: 'The download did not start. Check your connection and try again.',
  page: {
    kicker: 'Introduction',
    title: 'Before you start, one thing you can keep.',
    body: 'This book will not fix you. Nothing here is broken. It will ask you twelve questions you have been answering for other people, and leave room for you to answer them for yourself. Bring a pen. Skip what does not fit. Come back when you want.',
    number: 'p. 3',
  },
};

export const forYou = {
  photoAlt: 'Seen over her shoulder, a woman fills the pages of an open journal with a pen.',
  text: 'For you if you say sorry before you ask, if your list has everyone on it but you, and if you think better with a pen in your hand.',
  note: "it's a book, not therapy. if you need support right now, please talk to someone you trust or a professional.",
};

export const offer = {
  bookCover: 'Finish the Sentence',
  bookFoot: 'The book · 12 chapters',
  workbookFoot: 'The workbook · 12 weeks',
  titleA: 'Both books,',
  titleB: 'for',
  ebook: 'The ebook: 12 chapters, each opening with an unfinished sentence. PDF and EPUB, about 140 pages.',
  workbook: 'The workbook: 12 weeks of pages you write in, with the wheel of 8 life areas. Printable PDF, 96 pages.',
  payment: 'One payment by card through 2thx, in US dollars. Download right after paying.',
  note: 'finish it in your own words.',
  covers: 'The ebook cover in ink and the workbook in white, side by side.',
};

export const refund = {
  title: `Changed your mind within ${REFUND_DAYS} days? You get`,
  word: `all ${PRICE} back.`,
  body: `Write to ${CONTACT} from the email you bought with, inside ${REFUND_DAYS} days. No form, no questions asked. The refund goes back to your card through 2thx; banks take 5 to 10 business days to show it.`,
};

export const faq = {
  title: 'Questions, answered.',
  photoAlt: 'A small notebook and a pen on a wooden table outdoors, next to a cup.',
  body: ['Something else? Write to ', CONTACT, '. We answer within 2 business days.'] as const,
  items: [
    {
      q: 'Is this therapy?',
      a: 'No. It is a self-reflection book with writing prompts. It does not diagnose or treat anything, and it does not replace a therapist. If a prompt brings up something heavy, pause and talk to someone you trust or a professional.',
    },
    {
      q: 'What format are the files?',
      a: 'The ebook comes as PDF and EPUB, about 140 pages. The workbook is a printable PDF of 96 pages. They open on a phone, tablet, computer or e-reader.',
    },
    {
      q: 'Can I print the workbook?',
      a: 'Yes. It is made for it: print at home on A4 or US Letter, all at once or one week at a time.',
    },
    {
      q: 'How do I get the files after paying?',
      a: 'Right after paying you land on a page with your library, and we email you a link that works for 24 hours. You can ask for a new link any time with the same email.',
    },
    {
      q: 'Does the word I type in the sentence go anywhere?',
      a: 'No. It stays in your browser and disappears when you close the page. Nothing is sent or saved.',
    },
    {
      q: 'What if it is not for me?',
      a: `Write to ${CONTACT} within ${REFUND_DAYS} days and you get all ${PRICE} back. No questions asked.`,
    },
  ],
};

export const footer = {
  line: 'The rest is yours to',
  links: [
    { label: 'Refund', href: '/refund' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: CONTACT, href: `mailto:${CONTACT}` },
  ],
  legal: `© 2026 ${BRAND}. Payments by card through 2thx, in US dollars. A self-reflection book, not therapy.`,
};

export const stickyBar = {
  title: 'Ebook + workbook',
  price: `${PRICE}, one time`,
  cta: 'Buy both',
  opening: 'Opening…',
};

export const checkout = {
  back: 'Back to the sentence',
  product: PRODUCT,
  summary: `Ebook (PDF + EPUB, about 140 pages) and 12-week workbook (printable PDF, 96 pages). One payment, ${REFUND_DAYS}-day refund.`,
  for: 'for',
  showOrder: `Show order · ${PRICE_CENTS}`,
  title: 'Pay with card',
  body: 'You type your card on the secure page of 2thx, our payment provider. Your receipt and library link go to the email you use there.',
  pay: `Pay ${PRICE_CENTS}`,
  retry: `Try again, pay ${PRICE_CENTS}`,
  processing: 'Processing payment…',
  declined: { title: 'Your card was declined.', body: 'Nothing was charged. Try another card, or ask your bank why.' },
  network: {
    title: 'We could not reach the payment network.',
    body: 'Your card was not charged. Check your connection and try again.',
  },
  secure: 'Card payments by 2thx, in US dollars. Book Bloom Digital never sees your card number.',
  terms: ['By paying you agree to the ', 'terms', ' and the ', `${REFUND_DAYS}-day refund`, '.'] as const,
};

export const thanks = {
  titleA: 'Thank you. Your files are',
  word: 'ready.',
  body: (email?: string) =>
    `We sent your receipt and a link to your library to ${email ?? 'the email you paid with'}. The link works for 24 hours; you can ask for a new one any time at /access with the same email.`,
  order: (ref: string) => `Order ${ref}`,
  cta: 'Open my library',
  note: 'start with chapter one, or anywhere.',
  none: {
    titleA: 'No order',
    word: 'found.',
    body: 'This page opens after a payment. If you already paid, your files are in your library: ask for a link with the email you used.',
    cta: 'Send me a library link',
    back: 'Back to the sentence',
  },
};

export const access = {
  expired: {
    title: 'That link has expired.',
    body: 'Library links work for 24 hours. Ask for a new one below; your files are still yours.',
  },
  title: 'Send a new library link to',
  label: 'Email you used to buy',
  placeholder: 'you@example.com',
  hint: 'We send a new download link to this address.',
  errorEmpty: 'Type the email you used to buy.',
  errorDomain: 'Check the email: it needs a domain, like .com.',
  errorFormat: 'Check the email: it needs an @, like you@example.com.',
  submit: 'Email me a link',
  sending: 'Sending…',
  help: [
    'If that email bought the book, the link arrives in a minute or two. Nothing there? Check spam, or write to ',
    CONTACT,
    '.',
  ] as const,
  sent: {
    title: 'Check your inbox.',
    body: (email: string) => `If ${email} bought the book, a new library link is on its way. It works for 24 hours.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
};

export const library = {
  title: 'Your library',
  meta: (email: string) => `${email} · bought 9 Nov 2026 · link valid until 10 Nov, 10:42 UTC`, // FICTÍCIO
  ebook: { cover: 'Finish the Sentence', title: 'The ebook', body: '12 chapters, about 140 pages.' },
  workbook: {
    title: 'The workbook',
    body: '12 weeks to write in, with the wheel of 8 life areas. Print at home on A4 or US Letter.',
  },
  // FICTÍCIO: tamanhos dos arquivos.
  pdf: 'Download PDF · 4.8 MB',
  epub: 'Download EPUB · 1.9 MB',
  printable: 'Download printable PDF · 12.6 MB',
  preparing: 'Preparing your files…',
  preparingNote:
    'Your files are being prepared. This takes under a minute; you can leave this page, the link in your email works too.',
  starting: 'Starting download…',
  done: 'Downloaded',
  failed: 'The download did not finish. Check your connection and try again; your link still works.',
  lost: 'Lost the link later? Ask for a new one at /access with the same email.',
  signOut: 'Sign out',
  empty: {
    title: 'Nothing here yet.',
    body: 'This email has no purchase on file. If you paid with another address, ask for a link with that one.',
    cta: 'Use another email',
  },
};

export const notFound = {
  titleA: 'This page is',
  word: 'still blank.',
  body: 'The link may be old or mistyped. The book, the sample and your library are one click away.',
  cta: 'Back to the sentence',
};

type LegalDoc = { title: string; updated: string; sections: { h: string; p: string }[] };
const UPDATED = 'Last updated November 11, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/refund': {
    title: `${REFUND_DAYS}-day refund`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Write to ${CONTACT} from the email you bought with, within ${REFUND_DAYS} days of paying. No form and no questions asked.`,
      },
      {
        h: 'What you get back',
        p: `All ${PRICE}, to the same card, through 2thx. Banks take 5 to 10 business days to show it.`,
      },
      {
        h: 'Your files',
        p: 'After a refund, the library link stops working. Files you already downloaded stay on your device.',
      },
    ],
  },
  '/privacy': {
    title: 'Privacy',
    updated: UPDATED,
    sections: [
      {
        h: 'What you type in the sentence',
        p: 'Stays in your browser. It is never sent, saved or measured, and it disappears when you close the page.',
      },
      {
        h: 'What we keep',
        p: 'The email you pay with, to send your receipt and library links. Card details stay with our payment provider, 2thx.',
      },
      {
        h: 'Analytics',
        p: 'If we count visits, we count clicks on the sample and the buy button, never the words you type.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/terms': {
    title: 'Terms',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT}: a digital ebook (PDF and EPUB) and a printable workbook (PDF), for ${PRICE}, one payment by card in US dollars.`,
      },
      {
        h: 'Your license',
        p: 'Read, print and keep the files for personal use. Please do not resell or share them publicly.',
      },
      {
        h: 'A book, not therapy',
        p: 'The book offers self-reflection prompts. It does not diagnose or treat anything and does not replace professional care.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
};
