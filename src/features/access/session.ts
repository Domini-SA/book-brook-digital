// Sessão simulada no navegador. Na versão real, o link do e-mail traz um token assinado (24 h) e o servidor libera
// os downloads; o webhook da 2thx grava os pedidos.
const KEY = 'bookbloom:access';

export type Session = { email: string; since: string };

export function readSession(): Session | null {
  try {
    const s = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as Session | null;
    return s && typeof s.email === 'string' ? s : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ email, since: new Date().toISOString() }));
  } catch {
    // navegação privada sem storage: a biblioteca abre só nesta visita
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}

/** Validação do e-mail com as mensagens do 07 (Field/Error). */
export function emailError(raw: string): 'empty' | 'domain' | 'format' | null {
  const email = raw.trim();
  if (!email) return 'empty';
  const at = email.indexOf('@');
  if (at < 1 || /\s/.test(email)) return 'format';
  if (!/\.[^.\s@]{2,}$/.test(email.slice(at + 1))) return 'domain';
  return null;
}
