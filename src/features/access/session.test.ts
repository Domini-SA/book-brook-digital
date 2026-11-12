import { describe, expect, it } from 'vitest';

import { emailError } from './session';

describe('e-mail do /access', () => {
  it('vazio pede o e-mail', () => expect(emailError(' ')).toBe('empty'));
  it('sem domínio usa a mensagem do 07 ("needs a domain, like .com")', () => {
    expect(emailError('maya@inbox')).toBe('domain');
    expect(emailError('maya@')).toBe('domain');
  });
  it('sem @ ou com espaço é formato inválido', () => {
    expect(emailError('maya.inbox.co')).toBe('format');
    expect(emailError('ma ya@inbox.co')).toBe('format');
  });
  it('aceita e-mail válido', () => expect(emailError(' maya@inbox.co ')).toBeNull());
});
