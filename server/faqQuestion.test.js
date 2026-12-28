import { describe, expect, test, vi } from 'vitest';
import { buildFaqEmail, sendFaqEmail, validateFaqSubmission } from './faqQuestion.js';

const valid = (overrides = {}) => ({
  name: 'Lisa Buyer', company: 'Buyer GmbH', email: 'buyer@example.com', market: 'Germany',
  topic: 'standards', product: 'NSD-101', quantity: '1000 pairs', message: 'Please confirm EN ISO 20345.',
  privacyAccepted: true, website: '', startedAt: 1_000, language: 'en', ...overrides,
});

describe('FAQ question server utilities', () => {
  test('accepts the exact valid multilingual payload', () => {
    expect(validateFaqSubmission(valid({ language: 'zh' }), 4_000)).toEqual({ ok: true, data: valid({ language: 'zh' }) });
  });

  test.each([
    ['honeypot', { website: 'spam' }], ['too fast', { startedAt: 3_500 }], ['bad email', { email: 'bad' }],
    ['bad topic', { topic: 'other' }], ['bad language', { language: 'fr' }], ['privacy', { privacyAccepted: false }],
    ['oversize', { message: 'x'.repeat(5001) }],
    ['oversize request', { junk: 'x'.repeat(12000) }],
  ])('rejects %s submissions', (_label, change) => {
    const result = validateFaqSubmission(valid(change), 4_000);
    expect(result.ok).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test('returns a whitelist-only data object', () => {
    const result = validateFaqSubmission(valid({ ignored:'not-forwarded' }), 4_000);
    expect(result.ok).toBe(true);
    expect(result.data).not.toHaveProperty('ignored');
  });

  test('builds escaped HTML, readable text and a safe reply-to address', () => {
    const email = buildFaqEmail(valid({ name: '<b>Buyer</b>', message: '<script>alert(1)</script>' }));
    expect(email.replyTo).toBe('buyer@example.com');
    expect(email.subject).toContain('Buyer GmbH');
    expect(email.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(email.html).not.toContain('<script>');
    expect(email.text).toContain('<script>alert(1)</script>');
  });

  test('sends through Resend without exposing the key in content', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 'email_1' }) });
    await expect(sendFaqEmail(valid(), { fetchImpl, apiKey: 'secret', fromEmail: 'Website <website@example.com>', toEmail: 'sales@nisdon.com' })).resolves.toEqual({ id: 'email_1' });
    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(options.headers.Authorization).toBe('Bearer secret');
    const body = JSON.parse(options.body);
    expect(body).toMatchObject({ from: 'Website <website@example.com>', to: ['sales@nisdon.com'], reply_to: 'buyer@example.com' });
    expect(options.body).not.toContain('secret');
  });
});
