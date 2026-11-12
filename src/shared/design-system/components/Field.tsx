import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';

/*
 * Field (07): rótulo sempre visível, campo branco com borda de tinta 1 px; foco = borda de 3 px; erro = borda e texto
 * vermelhos ligados por aria-describedby; desabilitado em cinza.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-label font-semibold">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-14 w-full rounded-none border bg-surface px-4 text-body text-ink outline-none placeholder:text-text-soft read-only:bg-disabled focus:border-[3px] focus:px-[14px] disabled:border-disabled disabled:bg-disabled',
          error ? 'border-2 border-error px-[15px] focus:border-error' : 'border-border',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 text-body-s font-semibold text-error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
