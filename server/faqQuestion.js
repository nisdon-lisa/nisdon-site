const LANGUAGES = new Set(['en', 'zh', 'ar', 'vi', 'de', 'pl', 'km', 'it']);
const TOPICS = new Set(['products', 'samples', 'standards', 'production', 'professional']);
const LIMITS = { name:100, company:150, email:254, market:100, topic:40, product:100, quantity:100, message:5000, language:5 };
const REQUIRED = ['name', 'company', 'email', 'market', 'topic', 'message', 'language'];
const ALLOWED = ['name','company','email','market','topic','product','quantity','message','privacyAccepted','website','startedAt','language'];
const MAX_PAYLOAD_SIZE = 10_000;

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[character]));

export function validateFaqSubmission(payload, now = Date.now()) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return { ok:false, errors:['payload'] };
  try { if (JSON.stringify(payload).length > MAX_PAYLOAD_SIZE) return { ok:false, errors:['payload'] }; } catch { return { ok:false, errors:['payload'] }; }
  const errors = [];
  for (const field of REQUIRED) if (typeof payload[field] !== 'string' || !payload[field].trim()) errors.push(field);
  for (const [field, limit] of Object.entries(LIMITS)) if (typeof payload[field] === 'string' && payload[field].length > limit) errors.push(field);
  if (typeof payload.email === 'string' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.push('email');
  if (!TOPICS.has(payload.topic)) errors.push('topic');
  if (!LANGUAGES.has(payload.language)) errors.push('language');
  if (payload.privacyAccepted !== true) errors.push('privacyAccepted');
  if (typeof payload.website !== 'string' || payload.website) errors.push('website');
  if (!Number.isFinite(payload.startedAt) || now - payload.startedAt < 2_000 || payload.startedAt > now) errors.push('startedAt');
  if (errors.length) return { ok:false, errors:[...new Set(errors)].slice(0, 12) };
  return { ok:true, data:Object.fromEntries(ALLOWED.map((field) => [field, payload[field]])) };
}

export function buildFaqEmail(data) {
  const rows = [
    ['Name',data.name], ['Company',data.company], ['Email',data.email], ['Market',data.market],
    ['Topic',data.topic], ['Product',data.product], ['Quantity',data.quantity], ['Language',data.language],
  ];
  const subjectCompany = String(data.company).replace(/[\r\n]/g, ' ').slice(0, 100);
  const text = `${rows.map(([label,value]) => `${label}: ${value || '—'}`).join('\n')}\n\nQuestion:\n${data.message}`;
  const htmlRows = rows.map(([label,value]) => `<tr><th align="left">${label}</th><td>${escapeHtml(value || '—')}</td></tr>`).join('');
  return {
    subject:`Website FAQ enquiry — ${subjectCompany}`,
    replyTo:data.email,
    text,
    html:`<h1>Website FAQ enquiry</h1><table>${htmlRows}</table><h2>Question</h2><p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>`,
  };
}

export async function sendFaqEmail(data, { fetchImpl = fetch, apiKey, fromEmail, toEmail }) {
  if (!apiKey || !fromEmail || !toEmail) throw new Error('Email service is not configured');
  const email = buildFaqEmail(data);
  const response = await fetchImpl('https://api.resend.com/emails', {
    method:'POST',
    headers:{ Authorization:`Bearer ${apiKey}`, 'Content-Type':'application/json' },
    body:JSON.stringify({ from:fromEmail, to:[toEmail], reply_to:email.replyTo, subject:email.subject, text:email.text, html:email.html }),
  });
  if (!response.ok) throw new Error('Email provider rejected the request');
  return response.json();
}
