import { getLandingPage, selectLandingProducts } from '../data/seoLandingPages';
import { localizeProductDetail } from '../i18n/productDetailLocalization';
import factoryHero from '../assets/factory-real/homepage-factory-workers.webp';
import steelHero from '../assets/factory-real/finished-black-boots.webp';
import electricalHero from '../assets/factory-real/quality-laboratory.webp';
import oemHero from '../assets/factory-real/mould-review.webp';

const heroes = { manufacturer: factoryHero, 'steel-toe': steelHero, 'electrical-insulation': electricalHero, 'oem-odm': oemHero };
const internalLink = (event, navigate, href) => { if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); navigate(href); };

export default function SeoLandingPage({ pageId, language = 'en', products = [], navigate, resolveImage }) {
  const locale = language === 'zh' ? 'zh' : 'en';
  const page = getLandingPage(pageId, locale);
  if (!page) return null;
  const selected = selectLandingProducts(products, pageId).slice(0, 6);
  return (
    <main className={`seo-landing seo-landing--${pageId}`} lang={locale} dir="ltr">
      <section className="seo-landing-hero section-shell"><div><p className="section-kicker orange">{page.eyebrow}</p><h1>{page.h1}</h1><p>{page.intro}</p><a className="primary-action" href="/contact" onClick={(event) => internalLink(event, navigate, '/contact')}>{page.cta}</a></div><img src={heroes[pageId]} alt={locale === 'zh' ? `${page.h1}，NISDON真实工厂实景` : `${page.h1} — real NISDON factory evidence`} width="960" height="720" fetchPriority="high" decoding="async" /></section>
      <section className="seo-proof section-shell"><div className="seo-section-intro"><h2>{page.sectionTitle}</h2><p>{page.sectionCopy}</p></div><div className="seo-proof-grid">{page.cards.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section className="seo-products section-shell"><div className="seo-section-intro"><p className="section-kicker orange">CATALOGUE</p><h2>{page.productTitle}</h2></div>{selected.length ? <div className="seo-product-grid">{selected.map((product) => { const display = localizeProductDetail(product, locale); const href = `/products/${product.id}`; return <article key={product.id}><a href={href} onClick={(event) => internalLink(event, navigate, href)}><img src={resolveImage(product)} alt={display.name} loading="lazy" /><span>{product.model || product.id}</span><h3>{display.name}</h3><p>{display.function}</p></a></article>; })}</div> : <p className="seo-products-empty">{locale === 'zh' ? '请联系我们，根据目录配置确认适合的型号。' : 'Contact us to confirm suitable catalogue models and documentation.'}</p>}</section>
      <section className="seo-faq section-shell"><div className="seo-section-intro"><p className="section-kicker orange">FAQ</p><h2>{locale === 'zh' ? '采购常见问题' : 'Sourcing questions'}</h2></div><div>{page.faq.map(([q, a]) => <details className="seo-faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className="seo-crosslinks section-shell"><a href="/factory-tour" onClick={(event) => internalLink(event, navigate, '/factory-tour')}>{locale === 'zh' ? '查看真实工厂流程' : 'View the real factory process'} →</a><a href="/quality" onClick={(event) => internalLink(event, navigate, '/quality')}>{locale === 'zh' ? '了解质量控制' : 'Review quality control'} →</a><a className="primary-action" href="/contact" onClick={(event) => internalLink(event, navigate, '/contact')}>{locale === 'zh' ? '联系采购团队' : 'Start your inquiry'}</a></section>
    </main>
  );
}
