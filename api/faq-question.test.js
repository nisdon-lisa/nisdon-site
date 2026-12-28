import { describe, expect, test, vi } from 'vitest';
import handler from './faq-question.js';

const payload = { name:'Lisa', company:'Buyer GmbH', email:'buyer@example.com', market:'DE', topic:'standards', product:'', quantity:'', message:'Question', privacyAccepted:true, website:'', startedAt:Date.now()-3000, language:'en' };
const response = () => {
  const res = { statusCode: 200, body: null, status: vi.fn((code) => { res.statusCode = code; return res; }), json: vi.fn((body) => { res.body = body; return res; }) };
  return res;
};

describe('/api/faq-question', () => {
  test('rejects unsupported methods and invalid content types', async () => {
    let res = response();
    await handler({ method:'GET', headers:{} }, res);
    expect(res.statusCode).toBe(405);
    res = response();
    await handler({ method:'POST', headers:{ 'content-type':'text/plain' }, body:payload }, res);
    expect(res.statusCode).toBe(415);
    res = response();
    await handler({ method:'POST', headers:{ 'content-type':'application/jsonp' }, body:payload }, res);
    expect(res.statusCode).toBe(415);
  });

  test('rejects an oversized request before validation or delivery', async () => {
    const res = response();
    await handler({ method:'POST', headers:{ 'content-type':'application/json', 'content-length':'13000' }, body:payload }, res);
    expect(res.statusCode).toBe(413);
    expect(res.body).toEqual({ ok:false, code:'PAYLOAD_TOO_LARGE' });
  });

  test('returns a bounded validation response without calling email', async () => {
    const res = response();
    await handler({ method:'POST', headers:{ 'content-type':'application/json' }, body:{ ...payload, email:'bad' } }, res);
    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({ ok:false, code:'INVALID_SUBMISSION' });
    expect(JSON.stringify(res.body).length).toBeLessThan(1000);
  });

  test('sends a valid message and returns no provider details', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok:true, json:async()=>({ id:'provider-secret-id' }) });
    const res = response();
    await handler({ method:'POST', headers:{ 'content-type':'application/json' }, body:payload }, res, { fetchImpl, apiKey:'key', fromEmail:'Site <site@example.com>', toEmail:'sales@nisdon.com', now:Date.now() });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok:true });
    expect(JSON.stringify(res.body)).not.toContain('provider-secret-id');
  });

  test('maps provider failures to a safe retryable response', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok:false, text:async()=> 'provider details' });
    const res = response();
    await handler({ method:'POST', headers:{ 'content-type':'application/json' }, body:payload }, res, { fetchImpl, apiKey:'key', fromEmail:'Site <site@example.com>', toEmail:'sales@nisdon.com', now:Date.now() });
    expect(res.statusCode).toBe(502);
    expect(res.body).toEqual({ ok:false, code:'DELIVERY_FAILED' });
  });
});
