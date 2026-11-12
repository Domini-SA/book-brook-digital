import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';

import { PRICE_VALUE, PRODUCT_SLUG } from '@/shared/content';

import { newOrderRef, startCheckout } from './api';

describe('checkout api', () => {
  it('gera a referência do pedido com o prefixo BD-', () => {
    expect(newOrderRef(1_700_000_000_000, 0.5)).toMatch(/^BD-[0-9A-Z]+-\d{3}$/);
  });

  it('manda só o produto e a referência (nunca o preço) e devolve o checkout_url', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ checkout_url: 'https://pay.test/x' })));
    const url = await startCheckout(PRODUCT_SLUG, 'BD-1', fetcher as unknown as typeof fetch);
    expect(url).toBe('https://pay.test/x');
    const body = JSON.parse((fetcher.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body).toEqual({ product: PRODUCT_SLUG, ref: 'BD-1' });
  });

  it('falha quando o servidor não está configurado (503)', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ code: 'not_configured' }), { status: 503 }));
    await expect(startCheckout(PRODUCT_SLUG, 'BD-1', fetcher as unknown as typeof fetch)).rejects.toThrow();
  });

  it('preço do site = PRICES do servidor', () => {
    const server = readFileSync(new URL('../../../server/checkout.mjs', import.meta.url), 'utf8');
    expect(server).toContain(`const PRICES = { '${PRODUCT_SLUG}': ${PRICE_VALUE} };`);
  });
});
