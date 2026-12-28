import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import App, { productGalleryImages } from './App';

afterEach(cleanup);
beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '', '/');
});

describe('NISDON catalogue website', () => {
  test('keeps detailed process photography on the factory tour instead of duplicating it on the homepage', () => {
    render(<App />);
    expect(screen.queryByRole('region', { name: 'Real factory and export evidence' })).not.toBeInTheDocument();

    window.history.replaceState({}, '', '/about');
    cleanup();
    render(<App />);
    expect(screen.queryByText('Material sheet preparation')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View the complete factory tour/i })).toHaveAttribute('href', '/factory-tour');
  });

  test('adds factory, quality and OEM supporting links to product details', () => {
    window.history.replaceState({}, '', '/products/004');
    render(<App />);
    const support = screen.getByRole('navigation', { name: 'Product sourcing support' });
    expect(within(support).getByRole('link', { name: 'Factory Tour' })).toHaveAttribute('href', '/factory-tour');
    expect(within(support).getByRole('link', { name: 'Quality Control' })).toHaveAttribute('href', '/quality');
    expect(within(support).getByRole('link', { name: 'OEM / ODM' })).toHaveAttribute('href', '/safety-footwear-oem-odm');
  });

  test('presents undated customer, packing and shipment evidence on the news index', () => {
    window.history.replaceState({}, '', '/news');
    render(<App />);
    const evidence = screen.getByRole('region', { name: 'Real business evidence' });
    expect(evidence.querySelectorAll('img')).toHaveLength(2);
    expect(within(evidence).queryByText('Customer factory visit')).not.toBeInTheDocument();
    expect(within(evidence).getByText('Order packing')).toBeInTheDocument();
    expect(within(evidence).getByText('Container shipment')).toBeInTheDocument();
    expect(evidence.querySelector('time')).not.toBeInTheDocument();
  });
  test('renders the professional homepage and catalogue-based messaging', () => {
    render(<App />);

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getAllByText('NISDON').length).toBeGreaterThan(0);
    expect(screen.getByLabelText('NISDON factory and safety footwear background video')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'sales@nisdon.com' })).toHaveAttribute('href', 'mailto:sales@nisdon.com');
  });

  test('does not expose the content editor in the public footer', () => {
    render(<App />);

    const footer = document.querySelector('footer');
    expect(within(footer).queryByRole('button', { name: 'Content editor' })).not.toBeInTheDocument();
    expect(within(footer).queryByText('Content editor')).not.toBeInTheDocument();
  });

  test('publishes verified social channels and a prefilled WhatsApp contact shortcut', () => {
    render(<App />);

    const footer = document.querySelector('footer');
    expect(within(footer).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/company/144140145/');
    expect(within(footer).getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://www.facebook.com/nisdonsafetyshoes/');
    expect(within(footer).getByRole('link', { name: 'TikTok' })).toHaveAttribute('href', 'https://www.tiktok.com/@nisdon_safety');
    expect(within(footer).getByRole('link', { name: 'TikTok test video' })).toHaveAttribute('href', 'https://www.tiktok.com/t/ZT5e9q5Lq/');
    expect(within(footer).getByRole('link', { name: 'YouTube' })).toHaveAttribute('href', 'https://www.youtube.com/@nisdonsafetyshoes');
    const whatsapp = screen.getByRole('link', { name: 'Chat with NISDON on WhatsApp' });
    expect(whatsapp.getAttribute('href')).toContain('https://wa.me/8615653688833?text=');
    expect(whatsapp).toHaveAttribute('target', '_blank');
  });

  test('presents the complete export buyer home-page journey', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /Your trusted safety footwear manufacturing partner/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Built for consistent export supply/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /lightweight customizable safety shoe/i })).toHaveAttribute('src', expect.stringContaining('lightweight-custom-safety-shoe-poster.png'));
    expect(screen.getByRole('heading', { name: /Capabilities behind every order/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Capabilities that make sourcing easier/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /heavy industrial safety boot/i })).toHaveAttribute('src', expect.stringContaining('heavy-industrial-safety-boot-poster.png'));
    expect(document.querySelector('img[src*="global-workplaces-safety-footwear.png"]')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Tell us what your market needs/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send inquiry' })).toBeInTheDocument();
  });

  test('shows buyer-searchable international standard references without claiming model certification', () => {
    render(<App />);

    expect(screen.getByText(/ISO 20345:2021 \+ Amd 1:2024/)).toBeInTheDocument();
    expect(screen.getByText('ASTM F2413-24')).toBeInTheDocument();
    expect(screen.getByText('CSA Z195')).toBeInTheDocument();
    expect(screen.getByText(/SRC \(EN ISO 20345:2011\)/)).toBeInTheDocument();
    expect(screen.getByText(/not a certification claim for every catalogue model/i)).toBeInTheDocument();
  });

  test('places the factory-first layout and shipment mosaic before the dual product posters', () => {
    render(<App />);

    const banner = screen.getByRole('img', { name: /global footwear sourcing and delivery network/i });
    const bannerSection = banner.closest('section');
    const factorySection = document.querySelector('.factory-story');
    const dualPosterSection = document.querySelector('.dual-poster-showcase');

    expect(banner).toHaveAttribute('src', expect.stringContaining('global-footwear-supply-partner-banner-gaomi.png'));
    expect(factorySection.querySelector('.factory-primary-layout')).toBeInTheDocument();
    expect(factorySection.querySelectorAll('img')).toHaveLength(1);
    expect(bannerSection).toHaveClass('global-supply-showcase');
    expect(bannerSection.querySelectorAll('img')).toHaveLength(4);
    expect(dualPosterSection).toHaveClass('dual-poster-showcase--paired');
    expect(factorySection.compareDocumentPosition(bannerSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bannerSection.compareDocumentPosition(dualPosterSection) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test('switches scoped marketing posters and matching full-size links with the selected language', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Select language, current: English/i }));
    fireEvent.click(screen.getByRole('option', { name: /中文/i }));

    const globalPoster = screen.getByRole('img', { name: '全球安全鞋采购与交付网络' });
    const lightweightPoster = screen.getByRole('img', { name: '适用于物流与轻工业的轻量可定制劳保鞋' });
    const capabilityPoster = screen.getByRole('img', { name: '制造与仓储能力概览' });

    expect(globalPoster).toHaveAttribute('src', expect.stringContaining('global-supply.zh.svg'));
    expect(lightweightPoster).toHaveAttribute('src', expect.stringContaining('lightweight-shoe.zh.svg'));
    expect(capabilityPoster).toHaveAttribute('src', expect.stringContaining('manufacturing-warehousing.zh'));
    expect(capabilityPoster.closest('a')).toHaveAttribute('href', capabilityPoster.getAttribute('src'));
    expect(document.querySelector('.home-hero video')).toHaveAttribute('poster', expect.stringContaining('hero.language-neutral.svg'));
  });

  test('uses right-to-left marketing poster variants when Arabic is selected', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Select language, current: English/i }));
    fireEvent.click(screen.getByRole('option', { name: /العربية/i }));

    expect(screen.getByRole('img', { name: 'شبكة توريد وتسليم أحذية السلامة عالمياً' }))
      .toHaveAttribute('src', expect.stringContaining('global-supply.ar.svg'));
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });

  test('does not mix English marketing labels into the Vietnamese homepage', () => {
    window.localStorage.setItem('nisdon-language', 'vi');
    render(<App />);

    expect(screen.getByText('SẢN XUẤT · CHẤT LƯỢNG · HỢP TÁC')).toBeInTheDocument();
    expect(screen.getByText('KHO VẬN')).toBeInTheDocument();
    expect(screen.getAllByText('Chuẩn bị linh kiện')).toHaveLength(2);
    expect(screen.getByText('Vật liệu đầu vào')).toBeInTheDocument();
    expect(screen.getByText('CHÚNG TÔI LÀM GÌ')).toBeInTheDocument();
    expect(screen.queryByText('COMPONENT PREPARATION')).not.toBeInTheDocument();
    expect(screen.queryByText('WHAT WE DO')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kiểm soát chất lượng có hồ sơ rõ ràng.' }).closest('main')).toHaveClass('language-vi');
  });

  test('uses the approved dark theme hook on the factory section', () => {
    render(<App />);

    expect(document.querySelector('.factory-story')).toHaveClass('factory-story--dark');
  });

  test('presents the optimized safety footwear production-line video and SEO on the about page', () => {
    window.history.replaceState({}, '', '/about');
    render(<App />);

    const video = screen.getByLabelText('NISDON labor protection shoe production line');
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('preload', 'metadata');
    expect(video).toHaveAttribute('poster', '/media/safety-footwear-production-line-poster.jpg');
    expect(video.querySelector('source')).toHaveAttribute('src', '/media/safety-footwear-production-line.mp4');
    expect(screen.getByRole('heading', { name: 'Safety footwear production line' })).toBeInTheDocument();
    expect(screen.getByText(/labor protection shoes including steel toe safety shoes/i)).toBeInTheDocument();
    expect(screen.getByText('Puncture-resistant work shoes')).toBeInTheDocument();
    expect(screen.getByText('Electrical insulation safety footwear')).toBeInTheDocument();
    expect(screen.getByText('OEM and ODM manufacturing')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Discuss a safety footwear project' })).toBeInTheDocument();
    expect(document.title).toBe('About NISDON Safety Footwear Manufacturer | NISDON');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('finished-batch staging'));
    expect(document.head.querySelector('meta[name="keywords"]')).toHaveAttribute('content', expect.stringContaining('Safety Footwear Manufacturer'));
    const schema = JSON.parse(document.head.querySelector('#safety-footwear-production-line-schema').textContent);
    expect(schema).toMatchObject({ '@type': 'VideoObject', duration: 'PT40S' });
    expect(schema.contentUrl).toContain('/media/safety-footwear-production-line.mp4');
  });

  test('localizes every visible production-line label on the Chinese about page', () => {
    window.history.replaceState({}, '', '/about');
    window.localStorage.setItem('nisdon-language', 'zh');
    render(<App />);

    expect(screen.getByRole('heading', { name: '劳保鞋自动化生产线' })).toBeInTheDocument();
    expect(screen.getByText('工厂视频 · 劳保鞋制造')).toBeInTheDocument();
    expect(screen.getAllByText('钢包头劳保鞋').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('00:40 · 工厂实拍')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '洽谈劳保鞋项目' })).toBeInTheDocument();
    expect(screen.queryByText('FACTORY VIDEO · LABOR PROTECTION SHOES')).not.toBeInTheDocument();
    expect(screen.queryByText('00:40 · FACTORY WALKTHROUGH')).not.toBeInTheDocument();
  });

  test('shows the complete factory panorama with expanded company strengths', () => {
    render(<App />);

    const section = document.querySelector('.factory-story');
    const panorama = section.querySelector('img.factory-panorama');

    expect(panorama).toHaveAttribute('src', expect.stringContaining('company-facility.png'));
    expect(section.querySelector('.factory-details')).toBeInTheDocument();
    expect(section.querySelectorAll('.factory-description')).toHaveLength(2);
    expect(section).toHaveTextContent(/international importers, distributors, industrial buyers and OEM brands/i);
    expect(section).toHaveTextContent(/shipment preparation/i);
    expect(section.querySelectorAll('.factory-proof > div')).toHaveLength(3);
  });

  test('uses paired capability images without repeating homepage image sources', () => {
    render(<App />);

    const capabilityStories = screen.getByRole('heading', { name: /Capabilities behind every order/i }).closest('section');
    expect(capabilityStories.querySelectorAll('.capability-story')).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'Manufacturing and warehousing aligned.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'A visible process from components to finished goods.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Quality control backed by clear records.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Documents matched to product and market.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Turn requirements into approved product specifications.' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: /Meeting global partners/i })).toHaveLength(1);
    expect(capabilityStories.querySelectorAll('.capability-poster-link')).toHaveLength(8);
    expect(capabilityStories.querySelectorAll('.capability-story-posters--pair')).toHaveLength(0);
    expect(capabilityStories.querySelectorAll('.capability-story-posters--single')).toHaveLength(5);
    expect(capabilityStories.querySelectorAll('.capability-story--gallery')).toHaveLength(1);
    expect(capabilityStories.querySelector('.capability-story--gallery').querySelectorAll('.capability-poster-link')).toHaveLength(3);
    expect(capabilityStories.querySelector('.capability-story--gallery').querySelectorAll('.capability-poster-image--complete')).toHaveLength(3);

    const homepageImages = [...document.querySelectorAll('.b2b-home img')]
      .map((image) => image.getAttribute('src'))
      .filter(Boolean);
    expect(new Set(homepageImages).size).toBe(homepageImages.length);
  });

  test('uses an accessible replaceable hero video with a language-neutral poster', () => {
    render(<App />);

    const video = screen.getByLabelText('NISDON factory and safety footwear background video');
    expect(video).toHaveAttribute('poster', expect.stringContaining('hero.language-neutral.svg'));
    expect(video).toHaveAttribute('playsinline');
    expect(video.muted).toBe(true);
    expect(document.querySelector('.hero-cutting-sparks')).not.toBeInTheDocument();
  });

  test('uses the language-neutral cover as the homepage video poster', () => {
    render(<App />);

    const hero = document.querySelector('.home-hero');
    expect(hero.querySelectorAll('video')).toHaveLength(1);
    expect(hero.querySelector('video')).toHaveAttribute('poster', expect.stringContaining('hero.language-neutral.svg'));
    expect(hero.querySelector('.hero-copy-block')).not.toBeInTheDocument();
  });

  test('presents four export sourcing capabilities', () => {
    render(<App />);

    const section = screen.getByRole('heading', { name: 'Capabilities that make sourcing easier.' }).closest('section');
    expect(section).toHaveClass('capability-section--dark');
    expect(screen.getByRole('heading', { name: 'OEM / ODM customization' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Quality control' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Reliable lead-time planning' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Global logistics support' })).toBeInTheDocument();
    expect(section.querySelectorAll('.capability-card')).toHaveLength(4);
    expect(section.querySelectorAll('.capability-card-icon svg')).toHaveLength(4);
    expect(within(section).getByRole('link', { name: /OEM \/ ODM customization/i })).toHaveAttribute('href', '#capability-story-05');
    expect(within(section).getByRole('link', { name: /Quality control/i })).toHaveAttribute('href', '#capability-story-03');
    expect(document.querySelector('#capability-story-05')).toBeInTheDocument();
  });

  test('opens the complete catalogue from primary navigation', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: 'Products' }));

    expect(window.location.pathname).toBe('/products');
    expect(screen.getByRole('heading', { name: /Find the right footwear/i })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(24);
    expect(screen.getAllByRole('article')[0]).toHaveTextContent('001');
  });

  test('opens product categories from the navigation dropdown and applies the selected filter', () => {
    render(<App />);

    const categoryNavigation = screen.getByRole('navigation', { name: 'Product categories' });
    expect(categoryNavigation).toHaveTextContent('Electrical insulation');
    expect(categoryNavigation).toHaveTextContent('Anti-static');
    expect(categoryNavigation).toHaveTextContent('Heat resistant');

    fireEvent.click(screen.getByRole('link', { name: 'Electrical insulation' }));
    expect(window.location.pathname).toBe('/products');
    expect(window.location.search).toBe('?category=insulation');
    expect(screen.getByRole('button', { name: 'Electrical insulation' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('shows the requested navigation without forum or sustainability', () => {
    render(<App />);
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });

    ['Home', 'Products', 'About', 'Quality', 'FAQ', 'News', 'Contact'].forEach((label) => expect(navigation).toHaveTextContent(label));
    expect(navigation).not.toHaveTextContent('Forum');
    expect(navigation).not.toHaveTextContent('Sustainability');
    fireEvent.click(screen.getByRole('link', { name: 'Quality' }));
    expect(screen.getByRole('heading', { name: 'Quality assurance' })).toBeInTheDocument();
  });

  test('does not render the retired forum page', () => {
    window.history.replaceState({}, '', '/forum');
    render(<App />);

    expect(screen.queryByRole('heading', { name: 'Buyer forum' })).not.toBeInTheDocument();
  });

  test('renders the professional news center and filters article cards', () => {
    window.history.replaceState({}, '', '/news');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Safety footwear insights for better buying decisions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How to choose safety footwear for different work environments' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Catalogue updates' })).not.toBeInTheDocument();
    const materials = screen.getByRole('button', { name: 'Materials & construction' });
    expect(materials).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(materials);
    expect(materials).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: /Read Steel toe caps vs composite toe caps/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Read A practical OEM\/ODM safety-footwear sampling workflow/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Product selection' }));
    expect(screen.getAllByRole('link', { name: /Read How to choose safety footwear for different work environments/i })).toHaveLength(2);
    expect(document.querySelector('.news-grid')).toHaveTextContent('How to choose safety footwear for different work environments');
  });

  test('opens a complete news article and related reading', () => {
    window.history.replaceState({}, '', '/news/steel-toe-vs-composite-toe');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Steel toe caps vs composite toe caps: what buyers should compare' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Compare the finished shoe' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Buyer checklist' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Related insights' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back to news' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Discuss your requirements' })).toBeInTheDocument();
  });

  test('falls back to the news index for an unknown article slug', () => {
    window.history.replaceState({}, '', '/news/not-a-real-article');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Safety footwear insights for better buying decisions' })).toBeInTheDocument();
  });

  test('sets route-specific metadata for the news index and article details', () => {
    window.history.replaceState({}, '', '/news/steel-toe-vs-composite-toe');
    const { unmount } = render(<App />);
    expect(document.title).toBe('Steel Toe vs Composite Toe Caps for Safety Footwear | NISDON');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Compare steel and composite'));
    unmount();

    window.history.replaceState({}, '', '/news');
    render(<App />);
    expect(document.title).toBe('Safety Footwear Insights & Buyer Guides | NISDON');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('product selection'));
  });

  test('localizes news content and direction when Arabic navigation is selected', () => {
    window.localStorage.setItem('nisdon-language', 'ar');
    window.history.replaceState({}, '', '/news');
    render(<App />);

    expect(document.querySelector('.news-page')).toHaveAttribute('lang', 'ar');
    expect(document.querySelector('.news-page')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('heading', { name: 'رؤى حول أحذية السلامة لاتخاذ قرارات شراء أفضل' })).toBeInTheDocument();
    expect(screen.queryByText('Featured insight')).not.toBeInTheDocument();
  });

  test('uses dedicated real photography from the website materials library for news', () => {
    window.history.replaceState({}, '', '/news');
    const { unmount } = render(<App />);
    expect(screen.getByRole('img', { name: 'Safety footwear samples displayed in the NISDON showroom' })).toHaveAttribute('src', expect.stringContaining('news-product-selection'));
    unmount();

    window.history.replaceState({}, '', '/news/steel-toe-vs-composite-toe');
    const { unmount: unmountToeCap } = render(<App />);
    expect(screen.getByRole('img', { name: 'Organised safety footwear inventory prepared for construction comparison' })).toHaveAttribute('src', expect.stringContaining('news-toe-cap-inventory'));
    unmountToeCap();

    window.history.replaceState({}, '', '/news/pu-rubber-eva-outsole-guide');
    const { unmount: unmountOutsole } = render(<App />);
    expect(screen.getByRole('img', { name: 'Safety footwear collection arranged for outsole material comparison' })).toHaveAttribute('src', expect.stringContaining('news-outsole-showroom'));
    unmountOutsole();

    window.history.replaceState({}, '', '/news/prepare-safety-footwear-rfq');
    render(<App />);
    expect(screen.getByRole('img', { name: 'Safety footwear samples and supplier credentials prepared for buyer discussions' })).toHaveAttribute('src', expect.stringContaining('news-rfq-credentials'));
  });

  test('routes quality navigation to the real-photo quality page', () => {
    window.history.replaceState({}, '', '/quality');
    render(<App />);

    expect(document.querySelector('.quality-page')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /finished safety footwear arranged in the factory inspection area/i })).toHaveAttribute(
      'src',
      expect.stringContaining('finished-footwear-inspection-area-branded.jpg'),
    );
    expect(screen.getByRole('button', { name: 'Show details for Finished-footwear inspection' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('img', { name: 'Protective toe cap components prepared for safety footwear quality review' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Safety footwear in the marked pre-shipment inspection waiting area' })).toBeInTheDocument();
  });

  test('renders complete Chinese quality-card copy and controls', () => {
    window.localStorage.setItem('nisdon-language', 'zh');
    window.history.replaceState({}, '', '/quality');
    render(<App />);

    expect(screen.getByRole('heading', { name: '防护部件评审' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '成鞋检验' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '出货前检验' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '查看成鞋检验详情' })).toBeInTheDocument();
    expect(screen.getByText('成品鞋在检验区按批次整理，进行工艺和外观细节检查。')).toBeInTheDocument();
  });


  test('opens a direct catalogue product route', () => {
    window.history.replaceState({}, '', '/products/135');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Black and grey Steel Toe Safety Shoes with Puncture Protection' })).toBeInTheDocument();
    expect(screen.getByText('BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS')).toBeInTheDocument();
    expect(screen.getByText('EN ISO 20345 S1P')).toBeInTheDocument();
    expect(screen.getByText('EN ISO 20345 S3')).toBeInTheDocument();
    expect(screen.getByText('EN ISO 20345 SRC*')).toBeInTheDocument();
    expect(screen.getByText('ASTM F2413')).toBeInTheDocument();
    expect(screen.getByText('CSA Z195')).toBeInTheDocument();
  });

  test('shows the optimized product 004 content and SEO metadata', () => {
    window.history.replaceState({}, '', '/products/004');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Military Green Mesh Protective Hiking Shoes, Non-Slip Rubber Outsole' })).toBeInTheDocument();
    expect(screen.getByText('IMPACT PROTECTION + PUNCTURE RESISTANCE + ANTI-SLIP GRIP')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Product highlights' })).toHaveTextContent('Metal lace hooks hold laces securely');
    expect(document.title).toBe('Military Green Mesh Hiking Shoes | Non-Slip Rubber Outsole | NISDON');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('impact and puncture protection'));
    expect(document.head.querySelector('meta[name="keywords"]')).toHaveAttribute('content', expect.stringContaining('Military Green'));
  });

  test('normalizes product gallery images and omits unresolved assets', () => {
    const gallery = productGalleryImages({
      name: 'Product 001',
      image: '001-shoe-90.png',
      gallery: [
        { image: '001-gallery-water-splash.jpg', alt: 'Water-splash product presentation' },
        { image: 'missing-gallery-image.png', alt: 'Missing image' },
      ],
    });

    expect(gallery).toHaveLength(2);
    expect(gallery[0]).toMatchObject({ alt: 'Product 001' });
    expect(gallery[0].src).toContain('001-shoe-90.png');
    expect(gallery[1]).toMatchObject({ alt: 'Water-splash product presentation' });
    expect(gallery[1].src).toContain('001-gallery-water-splash.jpg');
  });

  test('attaches artwork in the active language only to localized gallery assets', () => {
    const gallery = productGalleryImages({
      name: 'Product 005',
      image: '005.jpg',
      gallery: [
        { image: '005-gallery-anti-slip-outsole.jpg', alt: 'Traction presentation' },
        { image: '005-gallery-clean-product.jpg', alt: 'Clean product' },
      ],
    }, 'de');

    expect(gallery[1]).toMatchObject({ filename: '005-gallery-anti-slip-outsole.jpg' });
    expect(gallery[1].artwork.language).toBe('de');
    expect(gallery[1].artwork.regions[0].text.join(' ')).toMatch(/Rutschhemmender/);
    expect(gallery[2].artwork).toBeNull();
  });

  test('switches the homepage hero to Chinese', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /中文/i }));

    expect(screen.getByRole('heading', { name: '值得信赖的专业劳保鞋制造伙伴。' })).toBeInTheDocument();
    expect(window.localStorage.getItem('nisdon-language')).toBe('zh');
    expect(screen.getByRole('heading', { name: '制造与仓储协同。' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'OEM / ODM 定制' })).toBeInTheDocument();
  });

  test('restores a saved language and rejects unsupported values', () => {
    window.localStorage.setItem('nisdon-language', 'de');
    const { unmount } = render(<App />);
    expect(screen.getByRole('link', { name: 'Startseite' })).toBeInTheDocument();
    unmount();
    window.localStorage.setItem('nisdon-language', 'xx');
    render(<App />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  test('enables Arabic RTL and keeps contact identifiers readable', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /العربية/i }));
    expect(document.documentElement).toHaveAttribute('lang', 'ar');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('link', { name: 'الرئيسية' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'sales@nisdon.com' })).toHaveClass('force-ltr');
  });

  test('keeps dedicated contact identifiers LTR in Arabic', () => {
    window.localStorage.setItem('nisdon-language', 'ar');
    window.history.replaceState({}, '', '/contact');
    render(<App />);
    expect(screen.getByRole('link', { name: 'sales@nisdon.com' })).toHaveClass('force-ltr');
    expect(document.querySelector('a[href="tel:+8615653688833"]')).toHaveClass('force-ltr');
  });

  test('changes language without resetting the current product route', () => {
    window.history.replaceState({}, '', '/products/135');
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /Italiano/i }));
    expect(window.location.pathname).toBe('/products/135');
    expect(screen.getByRole('heading', { name: 'Scarpe antinfortunistiche con puntale in acciaio e protezione antiperforazione' })).toBeInTheDocument();
  });

  test('opens and closes the mobile navigation', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(document.querySelector('.site-nav')).toHaveClass('open');
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(document.querySelector('.site-nav')).not.toHaveClass('open');
  });

  test('opens the isolated browser content editor route', () => {
    window.history.replaceState({}, '', '/editor');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Create editor passphrase' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).not.toBeInTheDocument();
  });

  test('normalizes trailing slashes before rendering and metadata selection', () => {
    window.history.replaceState({}, '', '/factory-tour/');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /real safety footwear factory tour/i })).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://nisdon.com/factory-tour');
  });

  test('keeps the content editor in English and LTR without deleting the public preference', () => {
    window.localStorage.setItem('nisdon-language', 'ar');
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    window.history.replaceState({}, '', '/editor');
    render(<App />);
    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(document.documentElement).toHaveAttribute('dir', 'ltr');
    expect(window.localStorage.getItem('nisdon-language')).toBe('ar');
  });
});
