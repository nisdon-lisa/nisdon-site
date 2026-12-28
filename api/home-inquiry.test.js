import { describe, expect, test, vi } from 'vitest';
import handler from './home-inquiry.js';

const payload = {
  email: 'buyer@example.com', productInterest: 'insulated', market: 'Germany', quantity: '1000 pairs',
  requirements: 'Please quote.', privacyAccepted: true, website: '', startedAt: Date.now() - 3000, language: 'en',
};

const response = () => {
  const res = { statusCode: 200, body: null };
  res.status = vi.fn((code) => { res.statusCode = code; return res; });
  res.json = vi.fn((body) => { res.body = body; return res; });
  return res;
};

describe('/api/home-inquiry', () => {
  test('rejects unsupported methods, content types and oversized requests', async () => {
    let res = response();
    await handler({ method: 'GET', headers: {} }, res);
    expect(res.statusCode).toBe(405);
    res = response();
    await handler({ method: 'POST', headers: { 'content-type': 'text/plain' }, body: payload }, res);
    expect(res.statusCode).toBe(415);
    res = response();
    await handler({ method: 'POST', headers: { 'content-type': 'application/json', 'content-length': '13000' }, body: payload }, res);
    expect(res.statusCode).toBe(413);
  });

  test('returns bounded validation errors without sending email', async () => {
    const fetchImpl = vi.fn();
    const res = response();
    await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: { ...payload, email: 'bad' } }, res, { fetchImpl, now: Date.now() });
    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({ ok: false, code: 'INVALID_SUBMISSION' });
    expect(JSON.stringify(res.body).length).toBeLessThan(1000);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('delivers valid inquiries to sales@nisdon.com without provider details', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 'private-provider-id' }) });
    const res = response();
    await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }, res, {
      fetchImpl, apiKey: 'key', fromEmail: 'Site <site@example.com>', now: Date.now(),
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    const requestBody = JSON.parse(fetchImpl.mock.calls[0][1].body);
    expect(requestBody.to).toEqual(['sales@nisdon.com']);
    expect(JSON.stringify(res.body)).not.toContain('private-provider-id');
  });

  test('maps provider failures to a safe retryable response', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false });
    const res = response();
    await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: payload }, res, {
      fetchImpl, apiKey: 'key', fromEmail: 'Site <site@example.com>', now: Date.now(),
    });
    expect(res.statusCode).toBe(502);
    expect(res.body).toEqual({ ok: false, code: 'DELIVERY_FAILED' });
  });
});
