import { useEffect, useMemo, useState } from 'react';
import CatalogueBrowser from './components/CatalogueBrowser';
import ProductDetail from './components/ProductDetail';
import EditorApp from './editor/EditorApp';
import { createContentStore } from './cms/contentStore';
import { defaultContent } from './data/siteContent';
import logo from './assets/nisdon-shield-mark.png';
import landscapeHeroBanner from './assets/hero-page-01-landscape.png';
import impactFeature from './assets/safety-features/impact-puncture.png';
import insulationFeature from './assets/safety-features/electrical-insulation.png';
import antiStaticFeature from './assets/safety-features/anti-static.png';
import heatFeature from './assets/safety-features/heat-resistant.png';
import './styles.css';

const productImages = import.meta.glob('./assets/catalogue/products/*.{jpg,png}', { eager: true, query: '?url', import: 'default' });
const pageImages = import.meta.glob('./assets/catalogue/pages/*.jpg', { eager: true, query: '?url', import: 'default' });

const productImage = (product) => product.imageData || productImages[`./assets/catalogue/products/${product.image}`];
const pageImage = (name, imageData) => imageData || pageImages[`./assets/catalogue/pages/${name}`];
const safetyFeatureImages = { 'impact-puncture': impactFeature, 'electrical-insulation': insulationFeature, 'anti-static': antiStaticFeature, 'heat-resistant': heatFeature };

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    if (!navigator.userAgent.includes('jsdom')) window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };
  return [path, navigate];
}

function Header({ content, language, setLanguage, navigate }) {
  const [open, setOpen] = useState(false);
  const link = (event, path) => {
    event.preventDefault();
    setOpen(false);
    navigate(path);
  };
  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(event) => link(event, '/')} aria-label="NISDON home">
        <img src={logo} alt="NISDON shield logo" />
        <span><b>{content.brand.name}</b><small>{content.brand.descriptor}</small></span>
      </a>
      <button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}><i /><i /></button>
      <nav className={`site-nav${open ? ' open' : ''}`} aria-label="Primary navigation">
        <a href="/" onClick={(event) => link(event, '/')}>Home</a>
        <a href="/products" onClick={(event) => link(event, '/products')}>Products</a>
        <a href="/about" onClick={(event) => link(event, '/about')}>About</a>
        <a href="/quality" onClick={(event) => link(event, '/quality')}>Quality</a>
        <a href="/faq" onClick={(event) => link(event, '/faq')}>FAQ</a>
        <a href="/forum" onClick={(event) => link(event, '/forum')}>Forum</a>
        <a href="/news" onClick={(event) => link(event, '/news')}>News</a>
        <a href="/contact" onClick={(event) => link(event, '/contact')}>Contact</a>
      </nav>
      <div className="header-actions">
        <div className="language-switcher" aria-label="Language selector">
          <button type="button" className={language === 'en' ? 'active' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          <button type="button" className={language === 'zh' ? 'active' : ''} aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中文</button>
        </div>
        <a className="header-cta" href="/contact" onClick={(event) => link(event, '/contact')}>Start a project <span>↗</span></a>
      </div>
    </header>
  );
}

function HomePage({ content, navigate }) {
  const { hero, about, catalogue, safetyFeatures, services, contact } = content.site;
  return (
    <>
      <section className="home-hero">
        <div className="hero-visual"><img src={hero.imageData || landscapeHeroBanner} alt="NISDON 2026 professional safety footwear catalogue cover" /></div>
      </section>

      <section className="brand-strip" aria-label="Product capabilities"><span>Impact protection</span><span>Puncture protection</span><span>Electrical insulation</span><span>Anti-static</span><span>Heat resistant</span></section>

      <section className="about-section section-shell">
        <div className="about-copy"><p className="section-kicker">{about.eyebrow}</p><h2>{about.title}</h2><p>{about.copy}</p><button type="button" className="text-action dark" onClick={() => navigate('/about')}>Explore our capabilities <span>↗</span></button></div>
        <div className="about-visual"><img src={pageImage(about.image, about.imageData)} alt="NISDON manufacturing, warehousing and inspection capability" /></div>
      </section>

      <section className="safety-features-section">
        <div className="section-shell safety-features-heading"><p className="section-kicker orange">{safetyFeatures.eyebrow}</p><h2>{safetyFeatures.title}</h2><p>{safetyFeatures.copy}</p></div>
        <div className="safety-feature-stories">
          {safetyFeatures.items.map((item, index) => <article className="safety-feature-story" key={item.id}><img src={item.imageData || safetyFeatureImages[item.id]} alt={`${item.title} safety shoe in an industrial workplace`} /><div className="safety-feature-copy"><span>0{index + 1}</span><p className="safety-feature-keywords">{item.keywords}</p><h3>{item.title}</h3><p>{item.copy}</p><button type="button" onClick={() => navigate('/products')}>Explore catalogue <b>↗</b></button></div></article>)}
        </div>
      </section>

      <section className="catalogue-feature section-shell">
        <div className="section-heading"><div><p className="section-kicker orange">{catalogue.eyebrow}</p><h2>{catalogue.title}</h2></div><p>{catalogue.copy}</p></div>
        <div className="featured-products">
          {content.products.slice(0, 4).map((product) => <button type="button" key={product.id} onClick={() => navigate(`/products/${product.id}`)}><img src={productImage(product)} alt={`Product ${product.id}`} /><span>{product.id}</span></button>)}
        </div>
        <button type="button" className="primary-action dark-action" onClick={() => navigate('/products')}>View all 207 products</button>
      </section>

      <section className="services-section section-shell"><p className="section-kicker">WORKING WITH NISDON</p><div className="services-grid">{services.map((service, index) => <article key={service.title}><span>0{index + 1}</span><h3>{service.title}</h3><p>{service.copy}</p></article>)}</div></section>
      <ContactSection contact={contact} />
    </>
  );
}

function ContactSection({ contact }) {
  return (
    <section className="contact-section" id="contact">
      <div><p className="section-kicker orange">{contact.eyebrow}</p><h2>{contact.title}</h2><p>{contact.copy}</p></div>
      <div className="contact-card"><p>{contact.name}</p><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a><span>{contact.market}</span><span>{contact.location}</span></div>
    </section>
  );
}

function CataloguePage({ content, navigate }) {
  return (
    <main className="catalogue-page section-shell">
      <div className="page-heading"><p className="section-kicker orange">{content.site.catalogue.eyebrow}</p><h1>{content.site.catalogue.title}</h1><p>{content.site.catalogue.copy}</p></div>
      <CatalogueBrowser products={content.products} categories={content.categories} resolveImage={productImage} onSelect={(product) => navigate(`/products/${product.id}`)} />
    </main>
  );
}

function AboutPage({ content, navigate }) {
  const { about, services } = content.site;
  return <main className="about-page"><section className="interior-hero section-shell"><p className="section-kicker orange">{about.eyebrow}</p><h1>{about.title}</h1><p>{about.copy}</p></section><section className="capability-spread section-shell"><img src={pageImage(about.image, about.imageData)} alt="NISDON manufacturing capability" /><div>{services.map((service) => <article key={service.title}><h2>{service.title}</h2><p>{service.copy}</p></article>)}<button type="button" className="primary-action" onClick={() => navigate('/contact')}>Discuss your project</button></div></section></main>;
}

const informationPages = {
  '/quality': { eyebrow: 'QUALITY CONTROL', title: 'Quality assurance', copy: 'From incoming materials and component preparation to appearance, outsole, sizing and marking checks, quality discussions are matched to the confirmed product configuration.', cards: [['Configuration review', 'Confirm construction, protective function, materials and target-market requirements before sampling.'], ['Production checks', 'Coordinate in-process checks around assembly, forming, bonding and finished-product appearance.'], ['Pre-shipment confirmation', 'Review agreed specifications, packaging and commercial documentation before release.']] },
  '/faq': { eyebrow: 'BUYER SUPPORT', title: 'Frequently asked questions', copy: 'Quick guidance for international buyers planning safety-footwear sourcing and OEM or ODM projects.', cards: [['Can products be customized?', 'Colours, materials, branding, sizing and packaging can be discussed against model and order requirements.'], ['How should I request a quotation?', 'Share the product number, function, outsole, size range, quantity and destination market.'], ['Are catalogue functions final?', 'Catalogue wording is a starting point. Confirm the required configuration and supporting documentation before ordering.']] },
  '/forum': { eyebrow: 'PROJECT DIALOGUE', title: 'Buyer forum', copy: 'Use this space as a starting point for product-selection and project discussions with the NISDON export team.', cards: [['Model selection', 'Compare catalogue numbers by work environment, protection function and outsole construction.'], ['OEM & ODM dialogue', 'Discuss target price, branding, colour, materials, packaging and sampling priorities.'], ['Technical confirmation', 'Align claims and documentation with the exact configuration requested for your market.']] },
  '/news': { eyebrow: 'NISDON UPDATES', title: 'News & product updates', copy: 'Follow catalogue additions, safety-footwear development, exhibition activity and export-service updates.', cards: [['Catalogue updates', 'New models and configuration changes will be organised here for buyers.'], ['Product development', 'Materials, outsole constructions and protection-focused ranges can be introduced here.'], ['Exhibitions & company news', 'Use this section for verified event, factory and export-business updates.']] },
};

function InformationPage({ page, navigate }) {
  return <main className="information-page"><section className="interior-hero section-shell"><p className="section-kicker orange">{page.eyebrow}</p><h1>{page.title}</h1><p>{page.copy}</p></section><section className="information-grid section-shell">{page.cards.map(([title, copy]) => <article key={title}><span>+</span><h2>{title}</h2><p>{copy}</p></article>)}</section><div className="information-action section-shell"><button type="button" className="primary-action" onClick={() => navigate('/contact')}>Contact export sales</button></div></main>;
}

function Footer({ content, navigate }) {
  return <footer><button type="button" className="footer-brand" onClick={() => navigate('/')}><img src={logo} alt="" /><span>{content.site.brand.name}</span></button><p>Professional safety footwear for global OEM and ODM projects.</p><div><button type="button" onClick={() => navigate('/products')}>Catalogue</button><button type="button" onClick={() => navigate('/contact')}>Contact</button><button type="button" onClick={() => navigate('/editor')}>Content editor</button></div><small>© 2026 NISDON. Catalogue configurations require order confirmation.</small></footer>;
}

export default function App() {
  const store = useMemo(() => createContentStore({ defaults: defaultContent }), []);
  const [content, setContent] = useState(() => store.load());
  const [path, navigate] = usePath();
  const [language, setLanguage] = useState('en');
  const productId = path.match(/^\/products\/(\d{3})$/)?.[1];
  const product = productId ? content.products.find((item) => item.id === productId) : null;

  if (path === '/editor') {
    return <EditorApp content={content} store={store} onContentChange={setContent} resolveImage={productImage} onExit={() => navigate('/')} />;
  }

  let page;
  if (product) page = <ProductDetail product={product} imageUrl={productImage(product)} onBack={() => navigate('/products')} onEnquire={() => navigate('/contact')} />;
  else if (path === '/products') page = <CataloguePage content={content} navigate={navigate} />;
  else if (path === '/about') page = <AboutPage content={content} navigate={navigate} />;
  else if (path === '/contact') page = <main className="contact-page"><ContactSection contact={content.site.contact} /></main>;
  else if (informationPages[path]) page = <InformationPage page={informationPages[path]} navigate={navigate} />;
  else page = <HomePage content={content} language={language} navigate={navigate} />;

  return <div className="app-shell"><Header content={content.site} language={language} setLanguage={setLanguage} navigate={navigate} />{page}<Footer content={content} navigate={navigate} /></div>;
}
