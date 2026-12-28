import { useMemo, useState } from 'react';
import { getFaqItems, getFaqTopics } from '../data/faqModel';
import FaqQuestionForm from './FaqQuestionForm';

const TECHNICAL_TOKEN = /(EN ISO \d+|ASTM|CSA|ESD)/g;
const renderTechnicalText = (text) => text.split(TECHNICAL_TOKEN).map((part, index) => (
  /^(?:EN ISO \d+|ASTM|CSA|ESD)$/.test(part) ? <bdi dir="ltr" className="force-ltr" key={`${part}-${index}`}>{part}</bdi> : part
));

export default function FaqPage({ t, language }) {
  const [openItems, setOpenItems] = useState(() => new Set());
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState('all');
  const items = useMemo(() => getFaqItems(t), [t]);
  const topics = useMemo(() => getFaqTopics(t), [t]);
  const normalizedQuery = query.trim().toLocaleLowerCase(language);
  const visibleItems = items.filter((item) => {
    const topicMatches = activeTopic === 'all' || item.topics.includes(activeTopic);
    const searchable = `${item.question} ${item.answer}`.toLocaleLowerCase(language);
    return topicMatches && (!normalizedQuery || searchable.includes(normalizedQuery));
  });

  const clearFilters = () => { setQuery(''); setActiveTopic('all'); };
  const toggleItem = (id) => setOpenItems((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <main className="faq-page">
      <section className="faq-hero" aria-labelledby="faq-page-title">
        <div className="faq-hero-copy section-shell">
          <p className="section-kicker orange">{t('faq.page.eyebrow')}</p>
          <h1 id="faq-page-title">{t('faq.page.title')}</h1>
          <p>{t('faq.page.copy')}</p>
        </div>
        <aside className="faq-hero-summary"><strong>15</strong><p>{t('faq.page.summary')}</p></aside>
      </section>

      <section className="faq-content section-shell">
        <aside className="faq-topic-panel" aria-label={t('faq.page.browse')}>
          <p className="section-kicker orange">{t('faq.page.browse')}</p>
          <p>{t('faq.page.browseCopy')}</p>
          <nav className="faq-topic-nav">{topics.map((topic) => (
            <button type="button" className={activeTopic === topic.id ? 'is-active' : ''} aria-pressed={activeTopic === topic.id} onClick={() => setActiveTopic(topic.id)} key={topic.id}>{topic.label}</button>
          ))}</nav>
        </aside>

        <div className="faq-results">
          <header className="faq-results-head">
            <div><p className="section-kicker orange">FAQ</p><h2>{t('faq.page.questions')}</h2></div>
            <label className="faq-search"><span className="sr-only">{t('faq.page.search')}</span><input type="search" aria-label={t('faq.page.search')} placeholder={t('faq.page.search')} value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          </header>
          <p className="faq-result-count" aria-live="polite">{t('faq.page.resultCount', { count: visibleItems.length })}</p>
          {visibleItems.length ? <div className="faq-list">{visibleItems.map((item) => {
            const isOpen = openItems.has(item.id);
            const answerId = `faq-answer-${item.id}`;
            const questionId = `faq-question-${item.id}`;
            return <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.id}>
              <span className="faq-number force-ltr" aria-hidden="true">{String(items.indexOf(item) + 1).padStart(2, '0')}</span>
              <h3 id={questionId}><button className="faq-toggle" type="button" aria-expanded={isOpen} aria-controls={answerId} aria-label={t(isOpen ? 'faq.toggle.hide' : 'faq.toggle.show', { question: item.question })} onClick={() => toggleItem(item.id)}><span>{item.question}</span><i aria-hidden="true">+</i></button></h3>
              <div className="faq-answer" id={answerId} aria-labelledby={questionId} hidden={!isOpen}><p>{renderTechnicalText(item.answer)}</p></div>
            </article>;
          })}</div> : <div className="faq-empty"><h3>{t('faq.page.emptyTitle')}</h3><p>{t('faq.page.emptyCopy')}</p><button type="button" onClick={clearFilters}>{t('faq.page.clear')}</button></div>}

          <div className="faq-trust-strip">
            <div><strong>{t('faq.trust.specs.title')}</strong><span>{t('faq.trust.specs.copy')}</span></div>
            <div><strong>{t('faq.trust.export.title')}</strong><span>{t('faq.trust.export.copy')}</span></div>
            <div><strong>{t('faq.trust.quality.title')}</strong><span>{t('faq.trust.quality.copy')}</span></div>
          </div>
        </div>
      </section>

      <div className="faq-message-slot section-shell">
        <FaqQuestionForm t={t} language={language} />
      </div>
    </main>
  );
}
