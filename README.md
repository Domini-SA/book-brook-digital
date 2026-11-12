# Book Bloom Digital — site (Finish the Sentence)

Loja de um produto: **Finish the Sentence**, um ebook de 12 capítulos (cada um abre com uma frase incompleta) e um
workbook de 12 semanas para escrever, por **US$27**, pagamento único no cartão, reembolso de 14 dias. Direção visual
**A — Complete a Frase** (aprovada em 2026-11-09, 09): açafrão torrado, tinta, a lacuna branca e a caneta azul.
Mesmo molde e stack do `book-byte-bay`, `clever-chapter-co` e `motor-page`.

A pasta do projeto chama `book-brook-digital`; a marca no Figma é **Book Bloom Digital** (bookbloomdigital.com).
Os PNGs do Figma (`figma/`) não vão para o repositório.

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5224
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5225)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera public/samples/finish-the-sentence-sample.pdf (6 páginas)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Eczar** 800 na frase e nos títulos; **Red Hat Text** 400/600 no corpo, interface e checkout;
**Mansalva** só na caneta — a palavra digitada e as notas, nunca abaixo de 32 px).

## Telas

| Rota                          | Tela do Figma (06)                       | Estados                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Home desktop 1440 / mobile 390 / rolando | herói "I'm done apologizing for [lacuna]." (exemplo que se escreve, lacuna em foco, digitando, limite de 24) + nota à caneta + "Buy both, US$27" + fitas de frases · workbook aberto (com a palavra da visitante) · 12 frases com lacunas digitáveis (hover/foco viram tinta e mostram o capítulo) · amostra grátis · para quem é · oferta · reembolso · FAQ. Mobile: barra fixa "Ebook + workbook · Buy both" |
| `/checkout`                   | Checkout 2thx 1–7                        | resumo no açafrão ("for [US$27].") · pronto · processando · recusado (`?payment=declined`) · erro de rede · sucesso = `/thanks`. Mobile: "Show order · US$27.00"                                                                                                                                                                                                                                               |
| `/thanks`                     | /thanks desktop e mobile                 | `?ref=` → "Thank you. Your files are [ready.]" + e-mail + "Open my library" · sem `ref` → "No order [found.]"                                                                                                                                                                                                                                                                                                  |
| `/access`                     | /access + Biblioteca 1–2                 | pedir link novo (erros do 07) · link enviado (resposta neutra) · link vencido (`?token=expired`) · biblioteca (`?token=demo`) · arquivos sendo preparados (`?files=preparing`) · falha no download (`?download=fail`) · sem compra (`?library=empty`)                                                                                                                                                          |
| `/refund` `/privacy` `/terms` | (sitemap 04)                             |                                                                                                                                                                                                                                                                                                                                                                                                                |
| qualquer outra                | 404                                      | "This page is [still blank.]", `noindex`                                                                                                                                                                                                                                                                                                                                                                       |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?files=preparing`,
`/access?download=fail`, `/access?library=empty`, `/thanks?ref=BD-DEMO`, `/checkout?payment=declined`.

## Onde mexer

- Texto, as 12 frases e o preço: `src/shared/content.ts` (`PRICE_VALUE` = `PRICES` em `server/checkout.mjs`; o teste
  `api.test.ts` confere os dois).
- A palavra digitada: `src/shared/word.ts` — só na memória da aba (nada é enviado nem salvo, nem localStorage).
- Tokens: `src/styles.css` (`@theme` do 07: 25 cores semânticas, Eczar/Red Hat Text/Mansalva, escala com `clamp`
  entre 390 e 1440, raio 2/4, motion). Atenção: tamanho de texto e cor não podem ter o mesmo nome (`--text-ribbon`
  e `--color-ribbon` geravam a mesma classe `text-ribbon`); o tamanho das fitas é `--text-strip`.
- Assinatura da direção: `Gap.tsx` (lacuna, nota e seta à caneta) e o `GapInput` do herói (`sections/Hero.tsx`).
- Seções da home: `src/features/home/sections/`.

## Motion

- Tokens do 07: hover 160, reflow 180, entrada de seção 480, escrita 1200 ms (11 passos); easing standard
  `(0.2,0,0,1)` e exit `(0.4,0,1,1)`. Só opacidade e transform.
- **Assinatura:** o exemplo "my ambition" se escreve uma vez na lacuna, letra a letra (11 passos em 1,2 s); ao focar,
  some e a visitante escreve. Seções entram subindo 24 px. A barra fixa sobe em 160 ms.
- Com "reduzir movimento": a frase já aparece preenchida, as fitas ficam paradas e nada desliza.

## Conteúdo fictício

Marcados `FICTÍCIO` em `src/shared/content.ts` e no script da amostra (o 09 deixa tudo com o cliente):

- as 12 frases e os nomes dos capítulos (09: "lista final em aberto");
- preço **US$27**, reembolso de **14 dias**, tamanhos dos arquivos, datas da biblioteca de demonstração;
- o PDF `public/samples/finish-the-sentence-sample.pdf` (amostra-modelo de 6 páginas) e os textos legais.

**Autora fora do site** até existir (09). Revisão por profissional de saúde mental pendente (09): o site já diz em três
lugares que é "a book, not therapy".

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

1. `/checkout`: **Pay US$27.00** → `POST /api/checkout` com `{ product: 'finish-the-sentence', ref }` (ref `BD-…`).
2. `server/checkout.mjs` pega o valor de `PRICES` no servidor (o preço vindo do browser é ignorado) e chama
   `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` com `{ token, secret, amount, method_pay: 'card', postback,
return_url }`; devolve o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`; `/api/webhook` hoje só registra o recebimento (liberar o acesso e
   mandar o e-mail com o link assinado entra ali).
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede e nada é cobrado.

Testado contra uma API Dominipay falsa local: `amount: 27` mesmo com `amount`/`price` adulterados no body, produto
inválido → 400, sem credenciais → 503, `return_url` = `/thanks?ref=BD-…`. A cobrança real depende das credenciais no
`.env`.

Produção: `dist/` no nginx (`deploy/book-brook-digital.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages Functions. Aqui seguimos o molde dos outros sites: React + Framer Motion,
  nginx + endpoint Node.
- **Nada pisca nem fica em loop** (regra do molde): o cursor desenhado na lacuna fica parado, e as fitas do herói
  deslizam presas à rolagem em vez do loop de 40 s do 07.
- A largura da lacuna acompanha o texto na hora (sem a transição de 180 ms do 07): animar `width: auto` causaria
  reflow da frase inteira a cada letra.
- As frases do sumário ganharam lacunas digitáveis (o 06 só desenha o hover/foco): o foco é o que troca a linha para
  tinta, como pede o 07.
- O checkout do 06 desenha o formulário de cartão da 2thx; os campos ficam na página hospedada e aqui ficam o resumo,
  o botão e os estados processando / recusado / erro de rede.
- A biblioteca do 06 é uma tela própria; aqui ela vive em `/access` (com sessão), como no molde. Downloads simulados.
- O status HTTP 404 fica no nginx; o SPA só marca `noindex`.
