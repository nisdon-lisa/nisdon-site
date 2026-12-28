import { sendHomeInquiryEmail, validateHomeInquiry } from '../server/homeInquiry.js';

const reply = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res, dependencies = {}) {
  if (req.method !== 'POST') return reply(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED' });
  if (!/^application\/json(?:\s*;|$)/i.test(String(req.headers?.['content-type'] || ''))) return reply(res, 415, { ok: false, code: 'UNSUPPORTED_MEDIA_TYPE' });
  const contentLength = Number(req.headers?.['content-length'] || 0);
  if (Number.isFinite(contentLength) && contentLength > 10_000) return reply(res, 413, { ok: false, code: 'PAYLOAD_TOO_LARGE' });
  let body = req.body;
  if (typeof body === 'string') {
    if (body.length > 10_000) return reply(res, 413, { ok: false, code: 'PAYLOAD_TOO_LARGE' });
    try { body = JSON.parse(body); } catch { return reply(res, 400, { ok: false, code: 'INVALID_JSON' }); }
  }
  const validation = validateHomeInquiry(body, dependencies.now ?? Date.now());
  if (!validation.ok) return reply(res, 400, { ok: false, code: 'INVALID_SUBMISSION', fields: validation.errors });
  try {
    await sendHomeInquiryEmail(validation.data, {
      fetchImpl: dependencies.fetchImpl || fetch,
      apiKey: dependencies.apiKey || process.env.RESEND_API_KEY,
      fromEmail: dependencies.fromEmail || process.env.HOME_INQUIRY_FROM_EMAIL || process.env.FAQ_FROM_EMAIL,
      toEmail: dependencies.toEmail || process.env.HOME_INQUIRY_TO_EMAIL || 'sales@nisdon.com',
    });
    return reply(res, 200, { ok: true });
  } catch {
    return reply(res, 502, { ok: false, code: 'DELIVERY_FAILED' });
  }
}
