import { footer } from '@/shared/content';
import { cn, container, GapBlank } from '@/shared/design-system';
import { Link } from '@/shared/router';

// Rodapé (07): bloco de tinta com "The rest is yours to [ ]", links sublinhados e a linha legal.
export function Footer() {
  const item = 'inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:decoration-2';
  return (
    <footer className="on-ink bg-bg-ink text-on-ink">
      <div className={cn(container, 'pt-14 pb-12 md:pt-16')}>
        <p className="display text-h2">
          {footer.line} <GapBlank className="h-[0.8em] w-[3.4em]" />
        </p>
        <ul className="mt-8 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {footer.links.map((l) => (
            <li key={l.href}>
              {l.href.startsWith('mailto:') ? (
                <a href={l.href} className={item}>
                  {l.label}
                </a>
              ) : (
                <Link href={l.href} className={item}>
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-body-s">{footer.legal}</p>
      </div>
    </footer>
  );
}
