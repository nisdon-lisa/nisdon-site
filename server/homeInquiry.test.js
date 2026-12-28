import { describe, expect, test, vi } from 'vitest';
import { buildHomeInquiryEmail, sendHomeInquiryEmail, validateHomeInquiry } from './homeInquiry.js';

const valid = (overrides = {}) => ({
  email: 'buyer@example.com', productInterest: 'insulated', market: 'Germany', quantity: '1000 pairs',
  requirements: 'Please quote an EN ISO 20345 configuration.', privacyAccepted: true,
  website: '', startedAt: 1_000, language: 'en', ...overrides,
});

describe('HOME inquiry server utilities', () => {
  test('accepts a complete buyer inquiry and returns only allowed fields', () => {
    const result = validateHomeInquiry(valid({ ignored: 'not-forwarded' }), 4_000);
    expect(result.ok).toBe(true);
    expect(result.data).toEqual(valid());
    expect(result.data).not.toHaveProperty('ignored');
  });

  test.each([
    ['missing product', { productInterest: '' }], ['missing market', { market: '' }],
    ['missing quantity', { quantity: '' }], ['missing requirements', { requirements: '' }],
    ['bad email', { email: 'bad' }], ['privacy', { privacyAccepted: false }],
    ['honeypot', { website: 'spam' }], ['too fast', { startedAt: 3_500 }],
    ['oversize field', { requirements: 'x'.repeat(5001) }], ['oversize payload', { junk: 'x'.repeat(12000) }],
    ['bad language', { language: 'fr' }],
  ])('rejects %s submissions', (_label, change) => {
    const result = validateHomeInquiry(valid(change), 4_000);
    expect(result.ok).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test('builds escaped HTML and safe buyer reply metadata', () => {
    const email = buildHomeInquiryEmail(valid({ requirements: '<script>alert(1)</script>' }));
    expect(email.subject).toContain('Germany');
    expect(email.replyTo).toBe('buyer@example.com');
    expect(email.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(email.html).not.toContain('<script>');
    expect(email.text).toContain('<script>alert(1)</script>');
  });

  test('sends through Resend to the sales inbox without exposing the API key', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 'email_1' }) });
    await expect(sendHomeInquiryEmail(valid(), {
      fetchImpl, apiKey: 'secret', fromEmail: 'NISDON Website <website@example.com>', toEmail: 'sales@nisdon.com',
    })).resolves.toEqual({ id: 'email_1' });
    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(options.headers.Authorization).toBe('Bearer secret');
    expect(JSON.parse(options.body)).toMatchObject({
      from: 'NISDON Website <website@example.com>', to: ['sales@nisdon.com'], reply_to: 'buyer@example.com',
    });
    expect(options.body).not.toContain('secret');
  });
});

