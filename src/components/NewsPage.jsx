import { useState } from 'react';
import { getNewsArticle, getRelatedNewsArticles, newsArticles, newsCategories } from '../data/newsArticles';
import { getNewsUi, localizeNewsArticle, localizeNewsCategories } from '../i18n/newsLocalization';

function NewsLink({ article, navigate, ui, className = '' }) {
  const accessibleVerb = ui.read === 'Read article' ? 'Read' : ui.read;
  return (
    <a className={className} href={`/news/${article.slug}`} aria-label={`${accessibleVerb} ${article.title}`} onClick={(event) => { event.preventDefault(); navigate(`/news/${article.slug}`); }}>
      {ui.read} <span aria-hidden="true">↗</span>
    </a>
  );
}

function ArticleCard({ article, image, navigate, ui }) {
  return (
    <article className="news-card">
      <a className="news-card-media" href={`/news/${article.slug}`} onClick={(event) => { event.preventDefault(); navigate(`/news/${article.slug}`); }} tabIndex="-1" aria-hidden="true">
        <img src={image} alt="" loading="lazy" />
      </a>
      <div className="news-card-copy">
        <div className="news-meta"><span>{article.categoryLabel}</span><time>{article.date}</time><span>{article.readTime}</span></div>
        <h2>{article.title}</h2>
        <p>{article.summary}</p>
        <NewsLink article={article} navigate={navigate} ui={ui} />
      </div>
    </article>
  );
}

function NewsIndex({ images, navigate, language, ui }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const localizedArticles = newsArticles.map((article) => localizeNewsArticle(article, language));
  const localizedCategories = localizeNewsCategories(newsCategories, language);
  const featured = localizedArticles[0];
  const cards = activeCategory === 'all' ? localizedArticles.slice(1) : localizedArticles.filter((article) => article.category === activeCategory);
  return (
    <main className="news-page" lang={language} dir={ui.direction}>
      <section className="news-hero section-shell">
        <p className="section-kicker orange">{ui.kicker}</p>
        <div><h1>{ui.heroTitle}</h1><p>{ui.heroCopy}</p></div>
      </section>
      <section className="news-feature section-shell" aria-label={ui.featured}>
        <div className="news-feature-media"><img src={images[featured.imageKey]} alt={featured.imageAlt} /></div>
        <div className="news-feature-copy">
          <p className="news-feature-label">{ui.featured}</p>
          <div className="news-meta"><span>{featured.categoryLabel}</span><time>{featured.date}</time><span>{featured.readTime}</span></div>
          <h2>{featured.title}</h2><p>{featured.summary}</p>
          <NewsLink article={featured} navigate={navigate} ui={ui} className="news-read-button" />
        </div>
      </section>
      <section className="news-library section-shell" aria-labelledby="news-library-title">
        <div className="news-library-heading"><div><p className="section-kicker orange">{ui.resources}</p><h2 id="news-library-title">{ui.libraryTitle}</h2></div><p>{ui.libraryCopy}</p></div>
        <div className="news-filters" aria-label={ui.filterLabel}>
          {localizedCategories.map((category) => <button type="button" key={category.id} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}
        </div>
        <div className="news-grid">{cards.map((article) => <ArticleCard key={article.slug} article={article} image={images[article.imageKey]} navigate={navigate} ui={ui} />)}</div>
      </section>
      <section className="news-real-evidence section-shell" aria-label="Real business evidence">
        <div className="news-library-heading"><div><p className="section-kicker orange">REAL OPERATIONS</p><h2>Order handling in practice</h2></div><p>Undated real-world evidence from order packing and shipment preparation. No destination or order quantity is implied.</p></div>
        <div className="news-evidence-grid">
          {(language === 'zh' ? [['订单包装', images.packing], ['集装箱装运', images.shipment]] : [['Order packing', images.packing], ['Container shipment', images.shipment]]).map(([title, image]) => <figure key={title}><img src={image} alt={`${title} — NISDON`} loading="lazy" /><figcaption>{title}</figcaption></figure>)}
        </div>
      </section>
      <section className="news-contact section-shell"><div><p className="section-kicker orange">{ui.start}</p><h2>{ui.helpTitle}</h2></div><div><p>{ui.helpCopy}</p><button type="button" onClick={() => navigate('/contact')}>{ui.discuss} ↗</button></div></section>
    </main>
  );
}

function NewsDetail({ article, images, navigate, language, ui }) {
  const related = getRelatedNewsArticles(article).map((item) => localizeNewsArticle(item, language));
  const localizedArticle = localizeNewsArticle(article, language);
  return (
    <main className="news-detail-page" lang={language} dir={ui.direction}>
      <article>
        <header className="news-detail-header section-shell">
          <button type="button" aria-label={ui.back} onClick={() => navigate('/news')}>← {ui.back}</button>
          <div className="news-meta"><span>{localizedArticle.categoryLabel}</span><time>{localizedArticle.date}</time><span>{localizedArticle.readTime}</span></div>
          <h1>{localizedArticle.title}</h1><p>{localizedArticle.summary}</p>
        </header>
        <div className="news-detail-image section-shell"><img src={images[article.imageKey]} alt={localizedArticle.imageAlt} /></div>
        <div className="news-detail-layout section-shell">
          <div className="news-detail-body">{localizedArticle.sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</div>
          <aside className="news-checklist"><span>{ui.takeaway}</span><h2>{ui.checklist}</h2><ul>{localizedArticle.takeaways.map((item) => <li key={item}>{item}</li>)}</ul><p>{ui.confirm}</p></aside>
        </div>
      </article>
      <section className="news-related section-shell" aria-labelledby="related-title"><div className="news-related-heading"><p className="section-kicker orange">{ui.keepReading}</p><h2 id="related-title">{ui.related}</h2></div><div className="news-related-grid">{related.map((item) => <ArticleCard key={item.slug} article={item} image={images[item.imageKey]} navigate={navigate} ui={ui} />)}</div></section>
      <section className="news-detail-cta"><div className="section-shell"><p>{ui.brief}</p><h2>{ui.decision}</h2><button type="button" onClick={() => navigate('/contact')}>{ui.requirements}</button></div></section>
    </main>
  );
}

export default function NewsPage({ slug, images, navigate, language = 'en' }) {
  const article = slug ? getNewsArticle(slug) : undefined;
  const ui = getNewsUi(language);
  return article ? <NewsDetail article={article} images={images} navigate={navigate} language={language} ui={ui} /> : <NewsIndex images={images} navigate={navigate} language={language} ui={ui} />;
}
