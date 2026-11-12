import { motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { access, CONTACT, DEMO_EMAIL, hero, library } from '@/shared/content';
import { Button, ButtonLink, cn, container, Field, Ring } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';
import { useWord } from '@/shared/word';

import { clearSession, emailError, readSession, writeSession } from './session';

/**
 * /access (04/06): biblioteca e pedido de link novo, sem conta nem senha. Estados de demonstração por URL:
 * ?token=demo (link válido → biblioteca) · ?token=expired (link vencido) · ?files=preparing (arquivos sendo
 * preparados) · ?download=fail (falha no download) · ?library=empty (e-mail sem compra).
 */
export function AccessPage() {
  const { search } = useLocation();
  const token = search.get('token');
  const [, refresh] = useState(0);

  // Link válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(readSession()?.email ?? DEMO_EMAIL);
    navigate('/access', { replace: true });
  }, [token]);

  const session = token === 'expired' ? null : readSession();
  if (session) {
    return (
      <Library
        email={session.email}
        preparingAtStart={search.get('files') === 'preparing'}
        fail={search.get('download') === 'fail'}
        empty={search.get('library') === 'empty'}
        onSignOut={() => {
          clearSession();
          refresh((n) => n + 1);
        }}
      />
    );
  }
  return <RequestLink expired={token === 'expired'} />;
}

function RequestLink({ expired }: { expired: boolean }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const messages = { empty: access.errorEmpty, domain: access.errorDomain, format: access.errorFormat };

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const problem = emailError(email);
    if (problem) {
      setError(messages[problem]);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Resposta igual com ou sem compra (06): não revela e-mails.
    window.setTimeout(() => {
      setSending(false);
      setSentTo(email.trim());
    }, 900);
  }

  const [h0, c, h2] = access.help;
  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4.5rem)] pt-10 pb-20 md:pt-20')}>
      <motion.div variants={cascade} initial="hidden" animate="shown" className="max-w-[44rem]" key={sentTo ?? 'form'}>
        {expired && !sentTo && (
          <motion.div
            variants={cascadeItem}
            role="status"
            className="on-ink mb-6 max-w-[34rem] bg-bg-ink px-5 py-4 text-on-ink"
          >
            <p className="font-semibold">{access.expired.title}</p>
            <p className="mt-1 text-body-s">{access.expired.body}</p>
          </motion.div>
        )}
        {sentTo ? (
          <>
            <motion.h1 variants={cascadeItem} className="display text-h1">
              {access.sent.title}
            </motion.h1>
            <motion.p variants={cascadeItem} role="status" className="mt-6 max-w-[34rem] text-body-l">
              {access.sent.body(sentTo)}
            </motion.p>
            <motion.div variants={cascadeItem} className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
              <Button variant="quiet" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </motion.div>
          </>
        ) : (
          <>
            <motion.h1 variants={cascadeItem} className="display text-h1">
              {access.title}
            </motion.h1>
            <motion.form variants={cascadeItem} noValidate onSubmit={submit} className="mt-8 max-w-[35rem]">
              <Field
                inputRef={input}
                label={access.label}
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder={access.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                readOnly={sending}
                hint={access.hint}
                error={error}
              />
              <Button type="submit" loading={sending} className="mt-6">
                {sending ? access.sending : access.submit}
              </Button>
              <p className="mt-6 max-w-[30rem] text-body-s">
                {h0}
                <a href={`mailto:${c}`} className="underline underline-offset-4">
                  {CONTACT}
                </a>
                {h2}
              </p>
            </motion.form>
          </>
        )}
      </motion.div>
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Download simulado: na versão real cada botão baixa por link assinado de validade curta (08). */
function Download({
  label,
  variant,
  preparing,
  fail,
}: {
  label: string;
  variant: 'paper' | 'primary';
  preparing: boolean;
  fail: boolean;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const text = preparing
    ? library.preparing
    : {
        idle: label,
        starting: library.starting,
        done: `${library.done} · ${label.replace('Download ', '')}`,
        failed: label,
      }[status];
  return (
    <div>
      <Button
        variant={variant}
        loading={preparing || status === 'starting'}
        disabled={preparing}
        onClick={run}
        className="w-full whitespace-normal sm:w-auto"
      >
        {text}
      </Button>
      <span className="sr-only" aria-live="polite">
        {status === 'done' ? text : ''}
      </span>
      {status === 'failed' && (
        <p
          role="alert"
          className={cn(
            'mt-2 max-w-[22rem] text-body-s font-semibold',
            variant === 'paper' ? 'text-error-on-ink' : 'text-error',
          )}
        >
          {library.failed}
        </p>
      )}
    </div>
  );
}

function Library({
  email,
  preparingAtStart,
  fail,
  empty,
  onSignOut,
}: {
  email: string;
  preparingAtStart: boolean;
  fail: boolean;
  empty: boolean;
  onSignOut: () => void;
}) {
  const [preparing, setPreparing] = useState(preparingAtStart);
  const w = useWord() || hero.example;
  // Arquivos sendo preparados: a página atualiza sozinha (demonstração: 6 s).
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  return (
    <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-surface-alt pt-10 pb-20 md:pt-16">
      <motion.div variants={cascade} initial="hidden" animate="shown" className={container}>
        <div className="grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
          <motion.h1 variants={cascadeItem} className="display text-h1">
            {library.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="max-w-[28rem] text-body-s text-text-soft lg:pb-4">
            {library.meta(email)}
          </motion.p>
        </div>

        {empty ? (
          <motion.div variants={cascadeItem} className="mt-10 max-w-[34rem]">
            <h2 className="display text-h3">{library.empty.title}</h2>
            <p className="mt-3 text-body">{library.empty.body}</p>
            <Button className="mt-6" onClick={onSignOut}>
              {library.empty.cta}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            variants={cascadeItem}
            className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
          >
            <section
              aria-labelledby="ebook-title"
              className="on-ink flex min-w-0 flex-col gap-6 bg-bg-ink p-6 text-on-ink sm:flex-row md:p-9"
            >
              <div aria-hidden className="h-44 w-32 shrink-0 bg-bg p-3 display text-[1.375rem] leading-[1.05] text-ink">
                {library.ebook.cover}
              </div>
              <div>
                <h2 id="ebook-title" className="display text-h3">
                  {library.ebook.title}
                </h2>
                <p className="mt-2 text-body-s">{library.ebook.body}</p>
                <div className="mt-5 flex flex-col gap-3 sm:items-start">
                  <Download label={library.pdf} variant="paper" preparing={preparing} fail={fail} />
                  {!preparing && <Download label={library.epub} variant="paper" preparing={false} fail={fail} />}
                </div>
              </div>
            </section>
            <section aria-labelledby="workbook-dl" className="min-w-0 bg-surface p-6 md:p-9">
              <p aria-hidden className="display text-[1.75rem] leading-[1.05] md:text-[2rem]">
                {hero.sentence}
              </p>
              <p aria-hidden className="mt-3 pen text-[2rem] leading-tight break-words text-pen">
                {preparing ? '…' : `${w}.`}
              </p>
              <h2 id="workbook-dl" className="mt-4 display text-h3">
                {library.workbook.title}
              </h2>
              <p className="mt-2 text-body-s">{library.workbook.body}</p>
              <div className="mt-5">
                <Download label={library.printable} variant="primary" preparing={preparing} fail={fail} />
              </div>
            </section>
          </motion.div>
        )}

        {preparing && !empty && (
          <p role="status" className="mt-8 max-w-[40rem] text-body">
            <Ring className="mr-2 align-[-0.15em]" />
            {library.preparingNote}
          </p>
        )}
        <motion.div variants={cascadeItem} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="text-body-s text-text-soft">{library.lost}</p>
          <Button variant="quiet" onClick={onSignOut}>
            {library.signOut}
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
}
