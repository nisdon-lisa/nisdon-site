import { useRef, useState } from 'react';
import { createTranslator } from '../i18n';
import { getTextDirection } from '../i18n/languages';

const ADDRESS = 'No. 5, 2603, Shuguang Road (North), Gaomi City, Shandong, China';
const EMAIL = 'sales@nisdon.com';
const PHONE = '+86 15653688833';
const WHATSAPP_URL = `https://wa.me/8615653688833?text=${encodeURIComponent('Hello, I am interested in NISDON safety footwear. Please send me product details and quotation information.')}`;

const initialValues = () => ({
  email: '', productInterest: '', market: '', quantity: '', requirements: '', privacyAccepted: false,
  website: '', startedAt: Date.now(),
});

const requiredFields = ['email', 'productInterest', 'market', 'quantity', 'requirements'];

function ContactIcon({ type }) {
  const paths = {
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    whatsapp: <><path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z" /><path d="M9 8.5c.4 2.7 2 4.3 4.6 5.1" /></>,
    phone: <path d="M6.7 3.5 9 7.8 6.8 9.6c1.2 2.8 3.4 5 6.2 6.2l1.8-2.2 4.3 2.3c.3.2.5.6.4 1-.5 2.2-2.1 3.4-4.2 3.1C9.2 19.1 4.9 14.8 4 8.7 3.7 6.6 4.9 4 6.7 3.5z" />,
    location: <><path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11z" /><circle cx="12" cy="10" r="2" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
}

export default function HomeInquirySection({ language = 'en', logo, factoryImage, fetchImpl = fetch }) {
  const t = createTranslator(language);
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
    requiredFields.forEach((field) => { if (!String(values[field]).trim()) next[field] = 'inquiry.required'; });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'inquiry.invalidEmail';
    if (!values.privacyAccepted) next.privacyAccepted = 'inquiry.privacyRequired';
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
      const response = await fetchImpl('/api/home-inquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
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

  const fieldError = (name) => errors[name] && <small id={`home-inquiry-error-${name}`} role="alert">{t(errors[name])}</small>;

  return (
    <section className="home-inquiry" aria-labelledby="home-inquiry-title" lang={language} dir={getTextDirection(language)}>
      <div className="home-inquiry-intro">
        <div className="home-inquiry-brand"><img src={logo} alt={t('inquiry.logoAlt')} /><div><strong>NISDON</strong><span>{t('inquiry.brandTagline')}</span></div></div>
        <div className="home-inquiry-heading"><p><i />{t('inquiry.kicker')}</p><h2 id="home-inquiry-title">{t('inquiry.title')}</h2><div>{t('inquiry.copy')}</div></div>
        <div className="home-inquiry-contacts">
          <a className="force-ltr" href={`mailto:${EMAIL}`}><ContactIcon type="email" /><span>{EMAIL}</span></a>
          <a className="force-ltr" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><ContactIcon type="whatsapp" /><span>WhatsApp {PHONE}</span></a>
          <a className="force-ltr" href="tel:+8615653688833"><ContactIcon type="phone" /><span>{t('inquiry.call')} {PHONE}</span></a>
          <div><ContactIcon type="location" /><span>{ADDRESS}</span></div>
        </div>
        <img className="home-inquiry-factory" src={factoryImage} alt={t('inquiry.factoryAlt')} />
      </div>
      <div className="home-inquiry-form-wrap">
        <form className="home-inquiry-form" noValidate onSubmit={submit}>
          <div className="home-inquiry-field">
            <label htmlFor="home-inquiry-email">{t('inquiry.workEmail')}</label>
            <input id="home-inquiry-email" name="email" type="email" dir="ltr" placeholder={t('inquiry.emailPlaceholder')} value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'home-inquiry-error-email' : undefined} />
            {fieldError('email')}
          </div>
          <div className="home-inquiry-field">
            <label htmlFor="home-inquiry-product">{t('inquiry.productInterest')}</label>
            <select id="home-inquiry-product" name="productInterest" value={values.productInterest} onChange={update} aria-invalid={Boolean(errors.productInterest)} aria-describedby={errors.productInterest ? 'home-inquiry-error-productInterest' : undefined}>
              <option value="">{t('inquiry.selectProduct')}</option><option value="lightweight-shoes">{t('inquiry.product.lightweight')}</option><option value="industrial-boots">{t('inquiry.product.industrial')}</option><option value="electrical-insulation">{t('inquiry.product.electrical')}</option><option value="anti-static">{t('inquiry.product.antiStatic')}</option><option value="heat-resistant">{t('inquiry.product.heat')}</option><option value="oem-odm">{t('inquiry.product.oem')}</option>
            </select>
            {fieldError('productInterest')}
          </div>
          <div className="home-inquiry-row">
            <div className="home-inquiry-field"><label htmlFor="home-inquiry-market">{t('inquiry.market')}</label><input id="home-inquiry-market" name="market" value={values.market} onChange={update} aria-invalid={Boolean(errors.market)} aria-describedby={errors.market ? 'home-inquiry-error-market' : undefined} />{fieldError('market')}</div>
            <div className="home-inquiry-field"><label htmlFor="home-inquiry-quantity">{t('inquiry.quantity')}</label><input id="home-inquiry-quantity" name="quantity" placeholder={t('inquiry.quantityPlaceholder')} value={values.quantity} onChange={update} aria-invalid={Boolean(errors.quantity)} aria-describedby={errors.quantity ? 'home-inquiry-error-quantity' : undefined} />{fieldError('quantity')}</div>
          </div>
          <div className="home-inquiry-field home-inquiry-message"><label htmlFor="home-inquiry-requirements">{t('inquiry.requirements')}</label><textarea id="home-inquiry-requirements" name="requirements" rows="5" placeholder={t('inquiry.requirementsPlaceholder')} value={values.requirements} onChange={update} aria-invalid={Boolean(errors.requirements)} aria-describedby={errors.requirements ? 'home-inquiry-error-requirements' : undefined} />{fieldError('requirements')}</div>
          <label className="home-inquiry-honeypot" aria-hidden="true">{t('inquiry.website')}<input name="website" tabIndex="-1" autoComplete="off" value={values.website} onChange={update} /></label>
          <label className="home-inquiry-privacy"><input name="privacyAccepted" type="checkbox" checked={values.privacyAccepted} onChange={update} aria-invalid={Boolean(errors.privacyAccepted)} aria-describedby={errors.privacyAccepted ? 'home-inquiry-error-privacy' : undefined} /><span>{t('inquiry.privacy')}</span></label>
          {errors.privacyAccepted && <small id="home-inquiry-error-privacy" className="home-inquiry-global-error" role="alert">{t(errors.privacyAccepted)}</small>}
          <button type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? t('inquiry.sending') : t('inquiry.send')}</button>
          <div className={`home-inquiry-status is-${status}`} role="status" aria-live="polite">
            {status === 'success' && t('inquiry.success')}
            {status === 'error' && <>{t('inquiry.error')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}
          </div>
        </form>
      </div>
    </section>
  );
}
