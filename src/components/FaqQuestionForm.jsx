import { useRef, useState } from 'react';
import { FAQ_TOPIC_IDS } from '../data/faqModel';

const initialValues = () => ({
  name: '', company: '', email: '', market: '', topic: '', product: '', quantity: '',
  message: '', privacyAccepted: false, website: '', startedAt: Date.now(),
});

const requiredFields = ['name', 'company', 'email', 'market', 'topic', 'message'];

export default function FaqQuestionForm({ t, language, endpoint = '/api/faq-question', fetchImpl = fetch }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const submittingRef = useRef(false);

  const update = (event) => {
    const { name, type, checked, value } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const validate = () => {
    const next = {};
    requiredFields.forEach((field) => { if (!String(values[field]).trim()) next[field] = t('faq.validation.required'); });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t('faq.validation.email');
    if (!values.privacyAccepted) next.privacyAccepted = t('faq.validation.privacy');
    return next;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    submittingRef.current = true;
    setStatus('submitting');
    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, language }),
      });
      if (!response.ok) throw new Error('Request failed');
      setValues(initialValues());
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  const field = (name, type = 'text') => (
    <label className="faq-form-field">
      <span>{t(`faq.form.${name}`)}</span>
      <input name={name} type={type} dir={name === 'email' || name === 'product' ? 'ltr' : undefined} value={values[name]} onChange={update} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `faq-error-${name}` : undefined} />
      {errors[name] && <small id={`faq-error-${name}`} role="alert">{errors[name]}</small>}
    </label>
  );

  return (
    <section className="faq-message" aria-labelledby="faq-form-title">
      <div className="faq-message-intro">
        <p className="section-kicker orange">{t('faq.form.eyebrow')}</p>
        <h2 id="faq-form-title">{t('faq.form.title')}</h2>
        <p>{t('faq.form.copy')}</p>
        <a href="mailto:sales@nisdon.com">sales@nisdon.com</a>
      </div>
      <form className="faq-question-form" noValidate onSubmit={submit}>
        <div className="faq-form-grid">
          {field('name')}{field('company')}{field('email', 'email')}{field('market')}
          <label className="faq-form-field">
            <span>{t('faq.form.topic')}</span>
            <select name="topic" value={values.topic} onChange={update} aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? 'faq-error-topic' : undefined}>
              <option value="">—</option>
              {FAQ_TOPIC_IDS.filter((id) => id !== 'all').map((id) => <option value={id} key={id}>{t(`faq.topic.${id}`)}</option>)}
            </select>
            {errors.topic && <small id="faq-error-topic" role="alert">{errors.topic}</small>}
          </label>
          {field('product')}{field('quantity')}
          <label className="faq-form-field faq-form-message">
            <span>{t('faq.form.message')}</span>
            <textarea name="message" rows="5" value={values.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'faq-error-message' : undefined} />
            {errors.message && <small id="faq-error-message" role="alert">{errors.message}</small>}
          </label>
        </div>
        <label className="faq-honeypot" aria-hidden="true">Website<input name="website" tabIndex="-1" autoComplete="off" value={values.website} onChange={update} /></label>
        <label className="faq-form-privacy"><input name="privacyAccepted" type="checkbox" checked={values.privacyAccepted} onChange={update} aria-invalid={Boolean(errors.privacyAccepted)} aria-describedby={errors.privacyAccepted ? 'faq-error-privacy' : undefined} /><span>{t('faq.form.privacy')}</span></label>
        {errors.privacyAccepted && <small id="faq-error-privacy" className="faq-form-global-error" role="alert">{errors.privacyAccepted}</small>}
        <button className="faq-form-submit" type="submit" disabled={status === 'submitting'}>{t(status === 'submitting' ? 'faq.form.submitting' : 'faq.form.submit')}</button>
        <div className={`faq-form-status is-${status}`} role="status" aria-live="polite">
          {status === 'success' && t('faq.status.success')}
          {status === 'error' && <><span>{t('faq.status.error')}</span> <span>{t('faq.status.fallback')}</span></>}
        </div>
      </form>
    </section>
  );
}
