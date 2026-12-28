import { useEffect, useMemo, useState } from 'react';
import { siFacebook, siTiktok, siWhatsapp, siYoutube } from 'simple-icons';
import CatalogueBrowser from './components/CatalogueBrowser';
import ProductDetail from './components/ProductDetail';
import LanguageSelector from './components/LanguageSelector';
import QualityPage from './components/QualityPage';
import FaqPage from './components/FaqPage';
import NewsPage from './components/NewsPage';
import HomeInquirySection from './components/HomeInquirySection';
import FactoryTourPage from './components/FactoryTourPage';
import SeoLandingPage from './components/SeoLandingPage';
import StandardsReference from './components/StandardsReference';
import { getNewsArticle } from './data/newsArticles';
import { createTranslator } from './i18n';
import { DEFAULT_LANGUAGE, getTextDirection, isSupportedLanguage, LANGUAGE_STORAGE_KEY } from './i18n/languages';
import { getHeroPoster, getMarketingImage } from './i18n/marketingImages';
import { getProductGalleryArtwork } from './i18n/productGalleryArtwork';
import EditorApp from './editor/EditorApp';
import { createContentStore } from './cms/contentStore';
import { defaultContent } from './data/siteContent';
import { LANDING_ROUTES } from './data/seoLandingPages';
import { applySeoDocument, getSeoPage } from './seo/siteSeo';
import { normalizePublicPath, PRODUCTION_ORIGIN } from './seo/siteConfig';
import logo from './assets/nisdon-shield-mark.png';
import factoryImage from './assets/company-facility.png';
import warehouseImage from './assets/warehouse-factory-floor.webp';
import packedCartonsImage from './assets/factory-real/packed-export-cartons.webp';
import containerShipmentImage from './assets/factory-real/container-shipment.webp';
import customerVisitImage from './assets/factory-real/customer-factory-visit.webp';
import aboutWarehouseImage from './assets/factory-2026/finished-goods-warehouse.jpg';
import aboutWorkshopImage from './assets/factory-2026/packed-material-warehouse.jpg';
import aboutUpperStorageImage from './assets/factory-real/packed-export-cartons.webp';
import materialRollStorageImage from './assets/factory-2026-more/footwear-material-roll-storage.jpg';
import exportPalletLoadingImage from './assets/factory-2026-more/export-pallet-truck-loading.jpg';
import orderSupportImage from './assets/factory-2026/order-support-31.png';
import preShipmentImage from './assets/factory-2026/pre-shipment-52.png';
import globalLogisticsImage from './assets/factory-2026/global-logistics-1.png';
import finishedShoeStagingImage from './assets/factory-2026-more/finished-safety-shoe-staging.jpg';
import warehousePackingTeamImage from './assets/factory-2026-more/safety-footwear-order-packing-team.png';
import exhibitionYellowBooth from './assets/capabilities/exhibition-yellow-booth.png';
import exhibitionWhiteBooth from './assets/capabilities/exhibition-white-booth.png';
import exhibitionHallD48 from './assets/capabilities/exhibition-hall-d48.png';
import newsSelectionImage from './assets/news/news-product-selection.jpg';
import newsToeCapImage from './assets/news/news-toe-cap-inventory.jpg';
import newsOutsoleImage from './assets/news/news-outsole-showroom.jpg';
import newsSamplingImage from './assets/news/news-digital-sampling.jpg';
import newsInspectionImage from './assets/news/news-pre-shipment.jpg';
import newsRfqImage from './assets/news/news-rfq-credentials.jpg';
import './styles.css';

const productImages = import.meta.glob('./assets/catalogue/products/*.{jpg,png}', { eager: true, query: '?url', import: 'default' });
const pageImages = import.meta.glob('./assets/catalogue/pages/*.jpg', { eager: true, query: '?url', import: 'default' });

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/144140145/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/nisdonsafetyshoes/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@nisdon_safety' },
  { id: 'video', label: 'TikTok test video', href: 'https://www.tiktok.com/t/ZT5e9q5Lq/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@nisdonsafetyshoes' },
];
const WHATSAPP_NUMBER = '8615653688833';
const WHATSAPP_MESSAGE = 'Hello, I am interested in NISDON safety footwear. Please send me product details and quotation information.';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function SocialIcon({ type }) {
  const linkedin = { path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77A1.75 1.75 0 0 0 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45A1.76 1.76 0 0 0 24 22.27V1.73C24 .77 23.2 0 22.22 0h.01z' };
  const icons = { linkedin, facebook: siFacebook, tiktok: siTiktok, video: siTiktok, youtube: siYoutube, whatsapp: siWhatsapp };
  const icon = icons[type];
  return <span className={`brand-icon brand-icon--${type}`} aria-hidden="true"><svg viewBox="0 0 24 24" role="img"><path d={icon.path} /></svg>{type === 'video' && <i>▶</i>}</span>;
}

function SocialLinks({ className = '' }) {
  return <nav className={`social-links ${className}`.trim()} aria-label="NISDON social media">{SOCIAL_LINKS.map((link) => <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}><SocialIcon type={link.id} /><span>{link.label}</span></a>)}</nav>;
}

const productImage = (product) => product.imageData || productImages[`./assets/catalogue/products/${product.image}`];
export const productGalleryImages = (product, language = DEFAULT_LANGUAGE) => [
  { src: productImage(product), alt: product.name, filename: product.image, artwork: getProductGalleryArtwork(product.image, language) },
  ...(product.gallery ?? []).map((item) => ({
    src: productImages[`./assets/catalogue/products/${item.image}`],
    alt: item.alt,
    filename: item.image,
    artwork: getProductGalleryArtwork(item.image, language),
  })),
].filter((item) => item.src);
const pageImage = (name, imageData) => imageData || pageImages[`./assets/catalogue/pages/${name}`];

function usePath() {
  const [path, setPath] = useState(() => normalizePublicPath(window.location.pathname));
  useEffect(() => {
    const update = () => setPath(normalizePublicPath(window.location.pathname));
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath);
    setPath(normalizePublicPath(new URL(nextPath, window.location.origin).pathname));
    if (!navigator.userAgent.includes('jsdom')) window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };
  return [path, navigate];
}

function Header({ content, categories, language, setLanguage, navigate, t }) {
  const [open, setOpen] = useState(false);
  const link = (event, path) => {
    event.preventDefault();
    setOpen(false);
    navigate(path);
  };
  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(event) => link(event, '/')} aria-label={t('header.homeLabel')}>
        <img src={logo} alt={t('header.logoAlt')} />
        <span><b>{content.brand.name}</b><small>{content.brand.descriptor}</small></span>
      </a>
      <button type="button" className="menu-toggle" aria-label={t(open ? 'header.closeMenu' : 'header.openMenu')} aria-expanded={open} onClick={() => setOpen((value) => !value)}><i /><i /></button>
      <nav className={`site-nav${open ? ' open' : ''}`} aria-label={t('header.primaryNav')}>
        <a href="/" onClick={(event) => link(event, '/')}>{t('header.nav.home')}</a>
        <div className="nav-products">
          <a href="/products" onClick={(event) => link(event, '/products')}>{t('header.nav.products')} <span className="nav-chevron" aria-hidden="true">⌄</span></a>
          <nav className="products-dropdown" aria-label={t('header.categories')}>
            {categories.filter((category) => category.visible !== false).map((category) => {
              const target = category.id === 'all' ? '/products' : `/products?category=${category.id}`;
              return <a key={category.id} href={target} onClick={(event) => link(event, target)}>{t(`categories.${category.id}`) || category.label}</a>;
            })}
          </nav>
        </div>
        <a href="/factory-tour" onClick={(event) => link(event, '/factory-tour')}>{language === 'zh' ? '工厂实景' : 'Factory Tour'}</a>
        {['about', 'quality', 'faq', 'news', 'contact'].map((item) => <a key={item} href={`/${item}`} onClick={(event) => link(event, `/${item}`)}>{t(`header.nav.${item}`)}</a>)}
      </nav>
      <div className="header-actions">
        <LanguageSelector language={language} onChange={setLanguage} />
        <a className="header-cta" href="/contact" onClick={(event) => link(event, '/contact')}>{t('header.cta')} <span>↗</span></a>
      </div>
    </header>
  );
}

function CapabilityIcon({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    customize: <><path d="M5 18.5h14M7 16l2.5-9h5L17 16M9.5 10h5M12 7V4" /><path d="M18 5l1 1m-4-3 1 1" /></>,
    quality: <><path d="M12 3l7 3v5c0 4.7-2.8 8.2-7 10-4.2-1.8-7-5.3-7-10V6l7-3z" /><path d="M8.5 12l2.2 2.2 4.8-5" /></>,
    planning: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3.5 2M7 3.8 5.2 2M17 3.8 18.8 2" /></>,
    logistics: <><path d="M3 15h12V7H3v8zm12-5h3l3 3v2h-6v-5z" /><circle cx="7" cy="17.5" r="1.5" /><circle cx="18" cy="17.5" r="1.5" /><path d="M6 7V4h6v3" /></>,
  };
  return <span className="capability-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" {...common}>{icons[type]}</svg></span>;
}

function MobileSwipeHint() {
  return <div className="mobile-swipe-hint" aria-hidden="true"><i /><i /><i /><span>→</span></div>;
}

function HomePage({ content, language, navigate, t }) {
  const { hero } = content.site;
  const globalSupplyPoster = getMarketingImage('global-supply', language);
  const lightweightPoster = getMarketingImage('lightweight-shoe', language);
  const heavyDutyPoster = getMarketingImage('heavy-duty-boot', language);
  const supplyIntro = ({
    en: ['GLOBAL SUPPLY COORDINATION', 'From product sourcing and order consolidation to coordinated worldwide delivery.'],
    zh: ['全球供应协同', '从产品采购、订单整合到全球交付，全程协调衔接。'],
    ar: ['تنسيق التوريد العالمي', 'من توريد المنتجات وتجميع الطلبات إلى التسليم المنسق حول العالم.'],
    de: ['GLOBALE LIEFERKOORDINATION', 'Von der Produktbeschaffung und Auftragsbündelung bis zur koordinierten weltweiten Lieferung.'],
    it: ['COORDINAMENTO DELLA FORNITURA GLOBALE', 'Dall’approvvigionamento e consolidamento degli ordini alla consegna coordinata in tutto il mondo.'],
    pl: ['GLOBALNA KOORDYNACJA DOSTAW', 'Od pozyskiwania produktów i konsolidacji zamówień po skoordynowaną dostawę na cały świat.'],
    vi: ['ĐIỀU PHỐI CUNG ỨNG TOÀN CẦU', 'Từ tìm nguồn sản phẩm và hợp nhất đơn hàng đến giao hàng phối hợp trên toàn thế giới.'],
    km: ['ការសម្របសម្រួលផ្គត់ផ្គង់សកល', 'ចាប់ពីការស្វែងរកផលិតផល និងការរួមបញ្ចូលការបញ្ជាទិញ ដល់ការដឹកជញ្ជូនទូទាំងពិភពលោក។'],
  })[language] ?? ['GLOBAL SUPPLY COORDINATION', 'From product sourcing and order consolidation to coordinated worldwide delivery.'];
  const productSolutionsIntro = ({
    en: ['PRODUCT SOLUTIONS', 'Two safety footwear directions for different working environments.'],
    zh: ['产品解决方案', '针对不同工作环境的两种专业劳保鞋方向。'],
    ar: ['حلول المنتجات', 'اتجاهان لأحذية السلامة يناسبان بيئات عمل مختلفة.'],
    de: ['PRODUKTLÖSUNGEN', 'Zwei Sicherheitsschuh-Lösungen für unterschiedliche Arbeitsumgebungen.'],
    it: ['SOLUZIONI DI PRODOTTO', 'Due soluzioni di calzature di sicurezza per diversi ambienti di lavoro.'],
    pl: ['ROZWIĄZANIA PRODUKTOWE', 'Dwa kierunki obuwia ochronnego dla różnych środowisk pracy.'],
    vi: ['GIẢI PHÁP SẢN PHẨM', 'Hai hướng giày bảo hộ dành cho các môi trường làm việc khác nhau.'],
    km: ['ដំណោះស្រាយផលិតផល', 'ជម្រើសស្បែកជើងសុវត្ថិភាពពីរសម្រាប់បរិយាកាសការងារផ្សេងៗគ្នា។'],
  })[language] ?? ['PRODUCT SOLUTIONS', 'Two safety footwear directions for different working environments.'];
  const capabilityStoriesSource = [
    {
      number: '01',
      eyebrow: 'WAREHOUSING',
      title: 'Manufacturing and warehousing aligned.',
      copy: 'Production organisation, finished-goods handling, packing and storage kept visible across multi-style orders.',
      points: ['Component preparation', 'Order-based warehousing', 'Pre-shipment inspection'],
      posters: [
        ['manufacturing-warehousing'],
      ],
      target: '/about',
      action: 'Explore operations',
    },
    {
      number: '02',
      eyebrow: 'MANUFACTURING',
      title: 'A visible process from components to finished goods.',
      copy: 'Clear production ownership helps keep construction, sizing, finishing, packing and order information aligned.',
      points: ['Component preparation', 'Outsole forming', 'Upper and outsole assembly'],
      posters: [
        ['manufacturing-process'],
      ],
      target: '/about',
      action: 'View manufacturing',
    },
    {
      number: '03',
      eyebrow: 'QUALITY CONTROL',
      title: 'Quality control backed by clear records.',
      copy: 'Incoming materials, in-process checkpoints, final sampling and document review aligned to the confirmed product and market.',
      points: ['Incoming materials', 'In-process inspection', 'Final product sampling'],
      posters: [
        ['quality-control'],
      ],
      target: '/quality',
      action: 'Review quality approach',
    },
    {
      number: '04',
      eyebrow: 'COMPLIANCE',
      title: 'Documents matched to product and market.',
      copy: 'Certification and qualification claims are checked against valid originals for the confirmed model, scope and destination market.',
      points: ['Document verification', 'Model and scope review', 'Record retention'],
      posters: [
        ['compliance-documents'],
      ],
      posterFit: 'contain',
      target: '/quality',
      action: 'Review compliance',
    },
    {
      number: '05',
      eyebrow: 'CUSTOMIZATION',
      title: 'Turn requirements into approved product specifications.',
      copy: 'Colour, materials, construction, functions, sizing, packaging and delivery details are confirmed before production begins.',
      points: ['Requirement review', 'Model and sample approval', 'Order specification'],
      posters: [
        ['customization-cooperation'],
      ],
      posterFit: 'contain',
      target: '/contact',
      action: 'Discuss your requirements',
    },
    {
      number: '06',
      eyebrow: 'EXHIBITION & PARTNERSHIP',
      title: 'Meeting global partners where safety footwear matters.',
      copy: 'International exhibitions bring product presentation, live sample review and direct buyer conversations together in one focused setting.',
      points: ['Product presentation', 'Customer conversation', 'OEM and ODM cooperation'],
      posters: [
        [exhibitionYellowBooth, 'NISDON yellow safety footwear exhibition booth with visiting buyers'],
        [exhibitionWhiteBooth, 'NISDON export team and international customers at a white exhibition booth'],
        [exhibitionHallD48, 'NISDON team with international customers at Hall 11.2 D48'],
      ],
      gallery: true,
      target: '/contact',
      action: 'Meet our export team',
    },
  ];
  const capabilityStories = capabilityStoriesSource.map((story, index) => ({
    ...story,
    eyebrow: t(`story.${index + 1}.eyebrow`),
    title: t(`story.${index + 1}.title`),
    copy: t(`story.${index + 1}.copy`),
    action: t(`story.${index + 1}.action`),
    points: [1, 2, 3].map((point) => t(`story.${index + 1}.point${point}`)),
    posters: story.posters.map(([source, alt, altKey]) => {
      const localized = getMarketingImage(source, language);
      return localized ? [localized.src, t(localized.altKey)] : [source, altKey ? t(altKey) : alt];
    }),
  }));
  const capabilitiesSource = [
    ['01', 'OEM / ODM customization', 'Develop colours, materials, branding and packaging around your target market and confirmed model.'],
    ['02', 'Quality control', 'Align incoming, in-process and pre-shipment checks with the agreed product configuration.'],
    ['03', 'Reliable lead-time planning', 'Coordinate sampling, production milestones and order preparation with an export-focused team.'],
    ['04', 'Global logistics support', 'Prepare documentation, packaging information and shipment coordination for international orders.'],
  ];
  const capabilityLinks = [
    ['customize', '#capability-story-05'],
    ['quality', '#capability-story-03'],
    ['planning', '#capability-story-02'],
    ['logistics', '/news'],
  ];
  const capabilities = capabilitiesSource.map(([number], index) => [number, t(`capability.${index + 1}.title`), t(`capability.${index + 1}.copy`), ...capabilityLinks[index]]);
  return (
    <main className={`b2b-home language-${language}`}>
      <section className="home-hero" aria-labelledby="home-hero-title"><video className="hero-video" aria-label="NISDON factory and safety footwear background video" poster={hero.imageData || getHeroPoster(language)} autoPlay muted loop playsInline><source src="/nisdon-factory-background.mp4" type="video/mp4" /></video><div className="hero-shade" /><div className="hero-content"><p className="hero-eyebrow">{t('home.heroEyebrow')}</p><h1 id="home-hero-title">{t('home.heroTitle')}</h1><p>{t('home.heroCopy')}</p><div className="hero-actions"><button type="button" className="primary-action" onClick={() => navigate('/contact')}>{t('home.quote')} ↗</button><button type="button" className="outline-action" onClick={() => navigate('/about')}>{t('home.explore')}</button></div></div><div className="hero-index"><span>{t('home.catalogue')}</span><strong>207</strong><small>{t('home.styles')}</small></div></section>
      <section className="brand-strip" aria-label={t('home.brand.label')}><span>{t('home.brand.impact')}</span><span>{t('home.brand.puncture')}</span><span>{t('home.brand.insulation')}</span><span>{t('home.brand.antistatic')}</span><span>{t('home.brand.heat')}</span></section>
      <StandardsReference language={language} />
      <section className="factory-story factory-story--dark section-shell" aria-labelledby="factory-title">
        <div className="factory-primary-layout">
          <figure className="factory-primary-visual">
            <div className="factory-media">
              <img className="factory-panorama" src={factoryImage} alt="NISDON safety footwear manufacturing facility" fetchPriority="high" decoding="async" />
              <span className="force-ltr">GAOMI · SHANDONG · CHINA</span>
            </div>
          </figure>
          <div className="factory-details">
            <div className="factory-copy">
            <p className="section-kicker orange">{t('home.factoryKicker')}</p>
            <h2 id="factory-title">{t('home.factoryTitle')}</h2>
            <p className="factory-description">{t('home.factoryCopy')}</p>
            <p className="factory-description">{t('home.factoryCopy2')}</p>
            <button type="button" className="text-action dark" onClick={() => navigate('/about')}>{t('home.discover')} ↗</button>
            </div>
          </div>
        </div>
        <div className="factory-proof">
          <div><strong>207</strong><span>{t('home.factoryProof1')}</span></div>
          <div><strong>OEM / ODM</strong><span>{t('home.factoryProof2')}</span></div>
          <div><strong>EXPORT</strong><span>{t('home.factoryProof3')}</span></div>
        </div>
      </section>
      <section className="global-supply-showcase section-shell" aria-label="Global footwear supply and shipment coordination">
        <header className="global-supply-heading"><h2>{supplyIntro[0]}</h2><p>{supplyIntro[1]}</p></header>
        <div className="global-supply-mosaic">
          <figure className="global-supply-mosaic-map"><img src={globalSupplyPoster.src} alt={t(globalSupplyPoster.altKey)} loading="lazy" /></figure>
          <div className="global-supply-logistics-row">
            <figure><img src={orderSupportImage} alt="Export order loading with forklift and truck" loading="lazy" /><figcaption>{t('home.factoryProof3')}</figcaption></figure>
            <figure><img src={preShipmentImage} alt="Pre-shipment inspection and loading" loading="lazy" /><figcaption>{t('story.1.point3')}</figcaption></figure>
            <figure><img className="global-logistics-image" src={globalLogisticsImage} alt="Container truck prepared for international shipment" loading="lazy" /><figcaption>{t('capability.4.title')}</figcaption></figure>
          </div>
        </div>
        <MobileSwipeHint />
      </section>
      <header className="product-solutions-heading section-shell"><h2>{productSolutionsIntro[0]}</h2><p>{productSolutionsIntro[1]}</p></header>
      <section className="dual-poster-showcase dual-poster-showcase--paired section-shell" aria-label="Two safety footwear solutions">
        <figure>
          <img src={lightweightPoster.src} alt={t(lightweightPoster.altKey)} loading="lazy" />
          <figcaption><button type="button" onClick={() => navigate('/products?category=eva-outsole')}>{t('catalogue.viewDetails')} · {t('categories.eva-outsole')} ↗</button></figcaption>
        </figure>
        <figure>
          <img src={heavyDutyPoster.src} alt={t(heavyDutyPoster.altKey)} loading="lazy" />
          <figcaption><button type="button" onClick={() => navigate('/products?category=rubber-outsole')}>{t('catalogue.viewDetails')} · {t('categories.rubber-outsole')} ↗</button></figcaption>
        </figure>
      </section>
      <MobileSwipeHint />
      <section className="selected-work capability-stories" aria-labelledby="selected-work-title">
        <div className="section-shell work-heading"><div><p className="section-kicker orange">{t('home.workKicker')}</p><h2 id="selected-work-title">{t('home.workTitle')}</h2></div><p>{t('home.workCopy')}</p></div>
        <div className="capability-story-list section-shell">
          {capabilityStories.map((story) => (
            <article id={`capability-story-${story.number}`} className={`capability-story${story.gallery ? ' capability-story--gallery' : ''}`} key={story.number}>
              <div className="capability-story-copy">
                <div className="capability-story-index"><span>{story.number}</span><small>{story.eyebrow}</small></div>
                <h3>{story.title}</h3>
                <p>{story.copy}</p>
                <ul>{story.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <button type="button" onClick={() => navigate(story.target)}>{story.action} ↗</button>
              </div>
              <div className={`capability-story-posters ${story.gallery ? 'capability-story-posters--gallery' : story.posters.length === 1 ? 'capability-story-posters--single' : 'capability-story-posters--pair'}`}>
                {story.posters.map(([src, alt]) => <a className="capability-poster-link" href={src} target="_blank" rel="noreferrer" key={src}><img className={story.gallery || story.posterFit === 'contain' ? 'capability-poster-image--complete' : undefined} src={src} alt={alt} loading="lazy" /></a>)}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="capability-section capability-section--dark section-shell" aria-labelledby="capability-title"><div className="capability-intro"><p className="section-kicker orange">{t('home.capabilityKicker')}</p><h2 id="capability-title">{t('home.capabilityTitle')}</h2><p>{t('home.capabilityCopy')}</p></div><div className="capability-grid">{capabilities.map(([number, title, copy, icon, target]) => <a className="capability-card" href={target} key={number}><div className="capability-card-top"><span>{number}</span><CapabilityIcon type={icon} /></div><h3>{title}</h3><p>{copy}</p><i aria-hidden="true">↗</i></a>)}</div></section>
      <HomeInquirySection language={language} logo={logo} factoryImage={warehouseImage} />
    </main>
  );
}

function ContactSection({ contact, t }) {
  return (
    <section className="contact-section" id="contact">
      <div><p className="section-kicker orange">{contact.eyebrow}</p><h2>{t('contact.title')}</h2><p>{t('contact.copy')}</p></div>
      <div className="contact-card"><p>{contact.name}</p><a className="force-ltr" href={`mailto:${contact.email}`}>{contact.email}</a><a className="force-ltr" href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a><a className="force-ltr" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp +86 15653688833</a><span>{contact.market}</span><span>{contact.location}</span><SocialLinks className="contact-social-links" /></div>
    </section>
  );
}

function CataloguePage({ content, navigate, t, language }) {
  const requestedCategory = new URLSearchParams(window.location.search).get('category') || 'all';
  return (
    <main className="catalogue-page section-shell">
      <div className="page-heading"><p className="section-kicker orange">{content.site.catalogue.eyebrow}</p><h1>{t('catalogue.title')}</h1><p>{t('catalogue.copy')}</p></div>
      <CatalogueBrowser key={requestedCategory} products={content.products} categories={content.categories} initialCategory={requestedCategory} resolveImage={productImage} onSelect={(product) => navigate(`/products/${product.id}`)} t={t} language={language} />
    </main>
  );
}

function AboutPage({ content, navigate, t, language }) {
  const { about, services } = content.site;
  const evidence = language === 'zh' ? {
    kicker: '真实企业实力', title: '从成品仓储到订单发运，了解我们的劳保鞋供应基础。', intro: '原创实拍图片展示NISDON的成品仓储、包装物料管理与订单装车现场，帮助国际采购商直观了解订单交付支持。',
    items: [['生产与成品仓储', '成品鞋、包装纸箱与订单货物分区整理，为多款式劳保鞋订单提供清晰的仓储管理。'], ['包装物料仓储', '包装后的订单物料集中存放，并按生产与发运计划进行周转。'], ['出口订单装车', '叉车将打包货物装入运输车辆，衔接出厂与后续物流安排。']],
  } : {
    kicker: 'REAL COMPANY CAPABILITY', title: 'See the warehousing and dispatch foundation behind our safety footwear supply.', intro: 'Original factory photographs show NISDON finished-goods storage, packed-material management and order loading. They give international buyers a clearer view of the operational support behind delivery.',
    items: [['Production and finished-goods warehousing', 'Finished footwear, cartons and confirmed orders are separated and organised for multi-style safety footwear projects.'], ['Packed-material warehousing', 'Packed order materials are staged in a dedicated area and moved according to production and dispatch plans.'], ['Export order loading', 'A forklift loads secured goods for transport, connecting factory release with onward logistics coordination.']],
  };
  const evidenceImages = [aboutWarehouseImage, aboutWorkshopImage, aboutUpperStorageImage];
  const deliveryEvidence = language === 'zh' ? {
    kicker: '劳保鞋包装与订单核验', title: '真实仓库团队完成托盘加固与出货核验。', intro: '仓库实拍展示成品劳保鞋订单在发运前进行托盘打带、缠膜和包装状态检查。',
    items: [['托盘加固与出货核验', '仓库人员对劳保鞋订单进行打带、缠膜和包装状态检查，保护货物并衔接后续发运。', '尼仕盾仓库人员正在为劳保鞋订单托盘打带和缠膜']],
  } : {
    kicker: 'SAFETY FOOTWEAR PACKING & ORDER CHECKS', title: 'A real warehouse team securing pallets and completing release checks.', intro: 'Factory photography documents pallet strapping, stretch-wrapping and packaging-condition checks before finished safety footwear orders move to dispatch.',
    items: [['Pallet securing and release checks', 'Warehouse staff strap, stretch-wrap and inspect safety footwear orders to protect the goods and prepare them for onward dispatch.', 'NISDON warehouse team strapping and wrapping a safety footwear order pallet']],
  };
  const deliveryImages = [warehousePackingTeamImage];
  const operations = language === 'zh' ? {
    kicker: '供应与交付能力', title: '清晰管理原材料、成品批次与出口装车。', intro: '从鞋材卷料入库到成品批次暂存，再到托盘货物装车，真实图片展示订单交付链路中的三个关键环节。',
    items: [['鞋材卷料仓储', '鞋面与内里材料按类型集中存放，为后续排版、裁切与订单生产提供准备。'], ['成品批次暂存', '完成生产的劳保鞋按款式和批次放置在周转架上，等待检查、包装或下一步处理。'], ['出口托盘装车', '完成包装和缠膜的托盘货物通过叉车装车，衔接出厂发运。']],
  } : {
    kicker: 'SUPPLY & DELIVERY CAPABILITY', title: 'Clear control from footwear materials to finished batches and dispatch.', intro: 'Real photographs connect three important order stages: stored material rolls, finished-footwear batch staging and palletised export loading.',
    items: [['Footwear material storage', 'Upper and lining material rolls are grouped by type before nesting, cutting and order production.'], ['Finished-footwear batch staging', 'Completed safety shoes are organised by style and batch while awaiting inspection, packing or the next confirmed step.'], ['Palletised export loading', 'Packed and wrapped pallet loads are moved by forklift into the delivery vehicle for factory dispatch.']],
  };
  const operationImages = [materialRollStorageImage, finishedShoeStagingImage, exportPalletLoadingImage];
  const capabilityVisuals = [
    {
      src: customerVisitImage,
      number: '01',
      title: language === 'zh' ? '客户来访与 OEM / ODM 合作' : 'Customer Visit & OEM/ODM Cooperation',
      alt: 'NISDON customer and factory team reviewing a safety footwear project',
    },
  ];
  const cooperationIntro = language === 'zh' ? {
    kicker: '客户合作',
    title: '客户来访与 OEM / ODM 合作',
    copy: '通过面对面沟通确认产品结构、功能、品牌、包装与出口要求，让样品和订单信息保持一致。',
  } : {
    kicker: 'CUSTOMER COOPERATION',
    title: 'Customer Visit & OEM/ODM Cooperation',
    copy: 'Face-to-face project reviews align construction, functions, branding, packaging and export requirements before sampling and order preparation.',
  };
  return (
    <main className="about-page">
      <section className="interior-hero section-shell">
        <p className="section-kicker orange">{about.eyebrow}</p>
        <h1>{t('about.title')}</h1>
        <p>{t('about.copy')}</p>
      </section>
      <section className="production-line-showcase section-shell" aria-labelledby="production-line-title">
        <div className="production-line-copy">
          <p className="section-kicker orange">{t('about.production.kicker')}</p>
          <h2 id="production-line-title">{t('about.production.title')}</h2>
          <p>{t('about.production.copy1')}</p>
          <p>{t('about.production.copy2')}</p>
          <ul aria-label={t('about.production.capabilitiesAria')}>
            <li>{t('about.production.steelToe')}</li>
            <li>{t('about.production.puncture')}</li>
            <li>{t('about.production.electrical')}</li>
            <li>{t('about.production.oem')}</li>
          </ul>
          <button type="button" className="primary-action" onClick={() => navigate('/contact')}>{t('about.production.cta')}</button>
        </div>
        <figure className="production-line-media">
          <div className="production-line-video-frame">
            <video
              aria-label={t('about.production.videoAria')}
              aria-describedby="production-line-caption"
              controls
              playsInline
              preload="metadata"
              poster="/media/safety-footwear-production-line-poster.jpg"
            >
              <source src="/media/safety-footwear-production-line.mp4" type="video/mp4" />
            </video>
            <span aria-hidden="true">{t('about.production.badge')}</span>
          </div>
          <figcaption id="production-line-caption">{t('about.production.caption')}</figcaption>
        </figure>
      </section>
      <section className="about-factory-tour-cta section-shell" aria-labelledby="about-factory-tour-title">
        <div><p className="section-kicker orange">REAL FACTORY EVIDENCE</p><h2 id="about-factory-tour-title">Follow the complete process from material preparation to export packing.</h2></div>
        <p>The dedicated factory tour presents each production stage once, with clear process notes and real workshop photography.</p>
        <a className="outline-action" href="/factory-tour" onClick={(event) => { event.preventDefault(); navigate('/factory-tour'); }}>View the complete factory tour</a>
      </section>
      <section className="about-evidence section-shell" aria-labelledby="about-evidence-title">
        <header><p className="section-kicker orange">{evidence.kicker}</p><h2 id="about-evidence-title">{evidence.title}</h2><p>{evidence.intro}</p></header>
        <div className="about-evidence-grid">{evidence.items.map(([title, copy], index) => <figure key={title}><img src={evidenceImages[index]} alt={`${title} — NISDON safety footwear factory`} loading="lazy" /><figcaption><h3>{title}</h3><p>{copy}</p></figcaption></figure>)}</div>
      </section>
      <section className="about-evidence section-shell" aria-labelledby="about-operations-title">
        <header><p className="section-kicker orange">{operations.kicker}</p><h2 id="about-operations-title">{operations.title}</h2><p>{operations.intro}</p></header>
        <div className="about-evidence-grid">{operations.items.map(([title, copy], index) => <figure key={title}><img src={operationImages[index]} alt={`${title} — NISDON safety footwear supply and export operations`} loading="lazy" /><figcaption><h3>{title}</h3><p>{copy}</p></figcaption></figure>)}</div>
      </section>
      <section className="about-evidence about-delivery-evidence section-shell" aria-labelledby="about-delivery-title">
        <header><p className="section-kicker orange">{deliveryEvidence.kicker}</p><h2 id="about-delivery-title">{deliveryEvidence.title}</h2><p>{deliveryEvidence.intro}</p></header>
        <div className="about-evidence-grid about-delivery-grid about-delivery-grid-single">{deliveryEvidence.items.map(([title, copy, alt], index) => <figure key={title}><img src={deliveryImages[index]} alt={alt} loading="lazy" /><figcaption><h3>{title}</h3><p>{copy}</p></figcaption></figure>)}</div>
      </section>
      <section className="capability-spread section-shell">
        <div className="capability-spread-lead">
          <div className="capability-spread-gallery" aria-label="NISDON customer cooperation">
            {capabilityVisuals.map((visual) => <figure key={visual.number}><img src={visual.src} alt={visual.alt} loading="lazy" /><figcaption><span>{visual.number}</span><strong>{visual.title}</strong></figcaption></figure>)}
          </div>
          <aside className="cooperation-intro" aria-labelledby="cooperation-intro-title">
            <p>{cooperationIntro.kicker}</p>
            <h2 id="cooperation-intro-title">{cooperationIntro.title}</h2>
            <p>{cooperationIntro.copy}</p>
            <button type="button" className="primary-action" onClick={() => navigate('/contact')}>{t('about.cta')}</button>
          </aside>
        </div>
        <div className="capability-spread-services">{services.map((service) => <article key={service.title}><h2>{service.title}</h2><p>{service.copy}</p></article>)}</div>
      </section>
    </main>
  );
}

function Footer({ content, navigate, t, language }) {
  const seoLinks = language === 'zh' ? [['/safety-shoes-manufacturer', '劳保鞋厂家'], ['/steel-toe-safety-shoes', '钢包头劳保鞋'], ['/electrical-insulation-safety-shoes', '电绝缘劳保鞋'], ['/safety-footwear-oem-odm', '劳保鞋 OEM / ODM']] : [['/safety-shoes-manufacturer', 'Safety Shoes Manufacturer'], ['/steel-toe-safety-shoes', 'Steel Toe Safety Shoes'], ['/electrical-insulation-safety-shoes', 'Electrical Insulation Shoes'], ['/safety-footwear-oem-odm', 'OEM / ODM']];
  return <footer><button type="button" className="footer-brand" onClick={() => navigate('/')}><img src={logo} alt="" /><span>{content.site.brand.name}</span></button><p>{t('footer.copy')}</p><nav className="footer-seo-links" aria-label="Safety footwear solutions">{seoLinks.map(([href, label]) => <a key={href} href={href} onClick={(event) => { event.preventDefault(); navigate(href); }}>{label}</a>)}</nav><div className="footer-actions"><button type="button" onClick={() => navigate('/products')}>{t('footer.catalogue')}</button><button type="button" onClick={() => navigate('/contact')}>{t('footer.contact')}</button></div><SocialLinks className="footer-social-links" /><small>{t('footer.rights')}</small></footer>;
}

export default function App() {
  const store = useMemo(() => createContentStore({ defaults: defaultContent }), []);
  const [content, setContent] = useState(() => store.load());
  const [path, navigate] = usePath();
  const [language, setLanguage] = useState(() => {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(saved) ? saved : DEFAULT_LANGUAGE;
  });
  const t = useMemo(() => createTranslator(language), [language]);
  useEffect(() => {
    if (path === '/editor') {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      return;
    }
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.documentElement.dir = getTextDirection(language);
  }, [language, path]);
  const productId = path.match(/^\/products\/(\d{3})$/)?.[1];
  const product = productId ? content.products.find((item) => item.id === productId) : null;
  const newsSlug = path.match(/^\/news\/([^/]+)$/)?.[1];
  const newsArticle = newsSlug ? getNewsArticle(newsSlug) : null;
  const seoPath = newsSlug && !newsArticle ? '/news' : path;
  const landingPageId = LANDING_ROUTES[path];
  useEffect(() => {
    const pageSeo = getSeoPage(seoPath, language, { product, newsArticle, products: content.products });
    applySeoDocument(pageSeo, PRODUCTION_ORIGIN);
    let videoSchema = document.head.querySelector('#safety-footwear-production-line-schema');
    if (path === '/about') {
      if (!videoSchema) {
        videoSchema = document.createElement('script');
        videoSchema.id = 'safety-footwear-production-line-schema';
        videoSchema.type = 'application/ld+json';
        document.head.appendChild(videoSchema);
      }
      videoSchema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: 'NISDON Safety Footwear Production Line',
        description: pageSeo.description,
        thumbnailUrl: `${PRODUCTION_ORIGIN}/media/safety-footwear-production-line-poster.jpg`,
        contentUrl: `${PRODUCTION_ORIGIN}/media/safety-footwear-production-line.mp4`,
        uploadDate: '2026-11-24',
        duration: 'PT40S',
      });
    } else {
      videoSchema?.remove();
    }
  }, [path, seoPath, language, product, newsArticle, content.products]);

  if (path === '/editor') {
    return <EditorApp content={content} store={store} onContentChange={setContent} resolveImage={productImage} onExit={() => navigate('/')} />;
  }

  let page;
  if (product) page = <ProductDetail product={product} imageUrl={productImage(product)} galleryImages={productGalleryImages(product, language)} onBack={() => navigate('/products')} onEnquire={() => navigate('/contact')} onNavigate={navigate} t={t} language={language} />;
  else if (path === '/products') page = <CataloguePage content={content} navigate={navigate} t={t} language={language} />;
  else if (path === '/about') page = <AboutPage content={content} navigate={navigate} t={t} language={language} />;
  else if (path === '/factory-tour') page = <FactoryTourPage language={language} navigate={navigate} />;
  else if (landingPageId) page = <SeoLandingPage pageId={landingPageId} language={language} products={content.products} navigate={navigate} resolveImage={productImage} />;
  else if (path === '/quality') page = <QualityPage navigate={navigate} t={t} />;
  else if (path === '/faq') page = <FaqPage navigate={navigate} t={t} language={language} />;
  else if (path === '/news' || path.startsWith('/news/')) page = <NewsPage slug={newsSlug} images={{ selection: newsSelectionImage, toeCaps: newsToeCapImage, outsoles: newsOutsoleImage, customization: newsSamplingImage, inspection: newsInspectionImage, rfq: newsRfqImage, packing: packedCartonsImage, shipment: containerShipmentImage }} navigate={navigate} language={language} />;
  else if (path === '/contact') page = <main className="contact-page"><ContactSection contact={content.site.contact} t={t} /></main>;
  else page = <HomePage content={content} language={language} navigate={navigate} t={t} />;

  return <div className="app-shell"><Header content={content.site} categories={content.categories} language={language} setLanguage={setLanguage} navigate={navigate} t={t} />{page}<Footer content={content} navigate={navigate} t={t} language={language} /><a className="whatsapp-float force-ltr" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with NISDON on WhatsApp"><SocialIcon type="whatsapp" /><span>WhatsApp</span></a></div>;
}
