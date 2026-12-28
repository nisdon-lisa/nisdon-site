import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ProductDetail from './ProductDetail';
import { createTranslator } from '../i18n';

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  if (originalMatchMedia) window.matchMedia = originalMatchMedia;
  else delete window.matchMedia;
});

const product = {
  id: '135',
  model: '135',
  name: 'Editable product slot 135',
  function: 'IMPACT / PUNCTURE',
  material: 'RUBBER OUTSOLE',
  size: '36-46',
  image: '135.jpg',
  isPlaceholder: true,
  description: 'Reserved for a new product.',
};

describe('ProductDetail', () => {
  test('shows catalogue specifications and placeholder status', () => {
    render(<ProductDetail product={product} imageUrl="135.jpg" onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Product 135' })).toBeInTheDocument();
    expect(screen.getByText('IMPACT / PUNCTURE')).toBeInTheDocument();
    expect(screen.getByText('RUBBER OUTSOLE')).toBeInTheDocument();
    expect(screen.getByText('36-46')).toBeInTheDocument();
    expect(screen.getByText('Editable catalogue slot')).toBeInTheDocument();
  });

  test('supports catalogue return and enquiry actions', () => {
    const onBack = vi.fn();
    const onEnquire = vi.fn();
    render(<ProductDetail product={product} imageUrl="135.jpg" onBack={onBack} onEnquire={onEnquire} />);

    fireEvent.click(screen.getByRole('button', { name: 'Back to catalogue' }));
    fireEvent.click(screen.getByRole('button', { name: 'Enquire about product 135' }));
    expect(onBack).toHaveBeenCalledOnce();
    expect(onEnquire).toHaveBeenCalledWith(product);
  });

  test('switches the main image from accessible gallery thumbnails', () => {
    const galleryImages = [
      { src: '001-clean.png', alt: 'Product 001 clean product view' },
      { src: '001-water.png', alt: 'Product 001 water-splash presentation' },
      { src: '001-outsole.png', alt: 'Product 001 outsole and traction view' },
    ];

    render(<ProductDetail product={{ ...product, id: '001' }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByRole('img', { name: galleryImages[0].alt })).toHaveAttribute('src', galleryImages[0].src);
    const thumbnails = screen.getAllByRole('button', { name: /View product image/i });
    expect(thumbnails).toHaveLength(3);
    expect(thumbnails[0]).toHaveAttribute('aria-current', 'true');
    expect(thumbnails[1]).not.toHaveAttribute('aria-current');

    fireEvent.click(thumbnails[2]);

    expect(screen.getByRole('img', { name: galleryImages[2].alt })).toHaveAttribute('src', galleryImages[2].src);
    expect(thumbnails[0]).not.toHaveAttribute('aria-current');
    expect(thumbnails[2]).toHaveAttribute('aria-current', 'true');
  });

  test('keeps localized artwork synchronized across thumbnail, primary image, and zoom lens', () => {
    const artwork = {
      language: 'ar', direction: 'rtl',
      regions: [{ x: 0, y: 0, width: 100, height: 24, tone: 'dark', align: 'start', size: 'standard', masked: true, text: ['ثبات مقاوم للانزلاق'] }],
    };
    const galleryImages = [
      { src: '005-main.jpg', alt: 'Product 005 main view', artwork: null },
      { src: '005-traction.jpg', alt: 'Product 005 traction view', artwork },
    ];

    render(<ProductDetail product={{ ...product, id: '005' }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);
    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[1]);

    expect(screen.getAllByText('ثبات مقاوم للانزلاق')).toHaveLength(3);
    expect(screen.getAllByTestId('localized-gallery-artwork').filter((node) => node.getAttribute('dir') === 'rtl')).toHaveLength(3);
    expect(screen.getByTestId('product-zoom-lens')).toContainElement(screen.getAllByText('ثبات مقاوم للانزلاق')[1]);
  });

  test('keeps the artwork wrapper outside the product id badge span selector', () => {
    render(<ProductDetail product={{ ...product, id: '005' }} imageUrl="005.jpg" galleryImages={[{ src: '005.jpg', alt: 'Product 005' }]} onBack={() => {}} onEnquire={() => {}} />);

    const wrapper = screen.getByRole('img', { name: 'Product 005' }).closest('.localized-gallery-artwork');
    expect(wrapper.tagName).toBe('DIV');
    expect(wrapper).toHaveClass('product-detail-primary-image');
  });

  test('uses the catalogue fallback for broken thumbnail and zoom artwork', () => {
    const galleryImages = [
      { src: '005-main.jpg', alt: 'Product 005 main view' },
      { src: 'missing-detail.jpg', alt: 'Missing detail view' },
    ];
    render(<ProductDetail product={{ ...product, id: '005' }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);
    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[1]);
    const brokenImages = [...document.querySelectorAll('img[src="missing-detail.jpg"]')];
    expect(brokenImages.length).toBeGreaterThanOrEqual(2);
    brokenImages.forEach((node) => fireEvent.error(node));
    expect(brokenImages.every((node) => node.getAttribute('src')?.startsWith('data:image/svg+xml'))).toBe(true);
  });

  test('shows sparks on the first image and a moving detail lens without cropping later gallery images', () => {
    const galleryImages = [
      { src: '001-clean.png', alt: 'Product 001 clean product view' },
      { src: '001-water.png', alt: 'Product 001 water-splash presentation' },
      { src: '001-outsole.png', alt: 'Product 001 outsole and traction view' },
    ];
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('hover: hover'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    const { rerender } = render(<ProductDetail product={{ ...product, id: '001', sparkEffect: true }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByTestId('insulation-spark-canvas')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: galleryImages[0].alt }).closest('.product-detail-image')).not.toHaveClass('is-zoomable');

    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[1]);

    expect(screen.queryByTestId('insulation-spark-canvas')).not.toBeInTheDocument();
    const sceneImageFrame = screen.getByRole('img', { name: galleryImages[1].alt }).closest('.product-detail-image');
    expect(sceneImageFrame).toHaveClass('is-zoomable');
    expect(sceneImageFrame).not.toHaveClass('is-zooming');
    const zoomLens = screen.getByTestId('product-zoom-lens');
    expect(zoomLens).toHaveAttribute('aria-hidden', 'true');
    expect(zoomLens.querySelector('img')).toHaveAttribute('src', galleryImages[1].src);
    Object.defineProperty(sceneImageFrame, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100 }),
    });
    fireEvent.mouseMove(sceneImageFrame, { clientX: 150, clientY: 90 });
    expect(sceneImageFrame.style.getPropertyValue('--zoom-x')).toBe('75%');
    expect(sceneImageFrame.style.getPropertyValue('--zoom-y')).toBe('90%');
    expect(sceneImageFrame).toHaveClass('is-zooming');
    fireEvent.mouseLeave(sceneImageFrame);
    expect(sceneImageFrame.style.getPropertyValue('--zoom-x')).toBe('50%');
    expect(sceneImageFrame.style.getPropertyValue('--zoom-y')).toBe('50%');
    expect(sceneImageFrame).not.toHaveClass('is-zooming');

    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[0]);
    expect(screen.getByTestId('insulation-spark-canvas')).toBeInTheDocument();
    expect(screen.queryByTestId('product-zoom-lens')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: galleryImages[0].alt }).closest('.product-detail-image')).not.toHaveClass('is-zoomable');

    rerender(<ProductDetail product={{ ...product, id: '002' }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);
    expect(screen.queryByTestId('insulation-spark-canvas')).not.toBeInTheDocument();

    rerender(<ProductDetail product={{ ...product, id: '002', sparkEffect: true }} imageUrl="fallback.png" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);
    expect(screen.getByTestId('insulation-spark-canvas')).toBeInTheDocument();
  });

  test('shows the impact hammer on product 004 main image and disables it for gallery images', () => {
    const galleryImages = [
      { src: '004-main.jpg', alt: 'Product 004 main view' },
      { src: '004-scene.jpg', alt: 'Product 004 outdoor view' },
    ];
    window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<ProductDetail product={{ ...product, id: '004', hammerEffect: true }} imageUrl="004.jpg" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);

    const effect = screen.getByTestId('impact-hammer-effect');
    const frame = screen.getByRole('img', { name: galleryImages[0].alt }).closest('.product-detail-image');
    expect(frame).toHaveClass('has-hammer-effect');
    Object.defineProperty(frame, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100 }),
    });
    fireEvent.pointerMove(frame, { clientX: 20, clientY: 20, pointerType: 'mouse' });
    expect(effect).toHaveClass('is-tracking');
    expect(effect).not.toHaveClass('is-striking');
    expect(effect.style.getPropertyValue('--impact-x')).toBe('10%');
    expect(effect.style.getPropertyValue('--impact-y')).toBe('20%');

    fireEvent.pointerDown(frame, { clientX: 70, clientY: 65, pointerType: 'mouse' });
    expect(effect).toHaveClass('is-striking');
    expect(frame).toHaveClass('is-hammer-impact');
    expect(effect.style.getPropertyValue('--impact-x')).toBe('35%');
    expect(effect.style.getPropertyValue('--impact-y')).toBe('65%');

    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[1]);
    expect(screen.queryByTestId('impact-hammer-effect')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: galleryImages[1].alt }).closest('.product-detail-image')).not.toHaveClass('has-hammer-effect');
  });

  test('tracks at a head-up 45 degree angle and swings the hammer head down in an arc', () => {
    window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<ProductDetail product={{ ...product, id: '004', hammerEffect: true }} imageUrl="004.jpg" onBack={() => {}} onEnquire={() => {}} />);

    const effect = screen.getByTestId('impact-hammer-effect');
    const forcePointX = Number.parseFloat(effect.style.getPropertyValue('--hammer-force-x'));
    const forcePointY = Number.parseFloat(effect.style.getPropertyValue('--hammer-force-y'));
    const trackingAngle = Number.parseFloat(effect.style.getPropertyValue('--hammer-tracking-angle'));
    const windupAngle = Number.parseFloat(effect.style.getPropertyValue('--hammer-windup-angle'));
    const impactAngle = Number.parseFloat(effect.style.getPropertyValue('--hammer-impact-angle'));
    const liftX = Number.parseFloat(effect.style.getPropertyValue('--hammer-lift-x'));
    const liftY = Number.parseFloat(effect.style.getPropertyValue('--hammer-lift-y'));

    expect(forcePointX).toBeGreaterThan(80);
    expect(forcePointY).toBeGreaterThan(80);
    expect(trackingAngle).toBe(-45);
    expect(windupAngle).toBeLessThan(trackingAngle);
    expect(impactAngle).toBeGreaterThan(trackingAngle);
    expect(liftX).toBeLessThan(0);
    expect(liftY).toBeLessThan(-100);
    expect(effect.style.getPropertyValue('--hammer-overflow')).toBe('visible');
  });

  test('shows the antistatic discharge effect only on the 009 main image', () => {
    const galleryImages = [
      { src: '009-main.jpg', alt: 'Product 009 main view' },
      { src: '009-lab.jpg', alt: 'Product 009 laboratory view' },
    ];
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('hover: hover'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(<ProductDetail product={{ ...product, id: '009', antistaticEffect: true }} imageUrl="009.jpg" galleryImages={galleryImages} onBack={() => {}} onEnquire={() => {}} />);

    const frame = screen.getByRole('img', { name: galleryImages[0].alt }).closest('.product-detail-image');
    expect(screen.getByTestId('antistatic-discharge-effect')).toBeInTheDocument();
    expect(frame).toHaveClass('has-antistatic-effect');

    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[1]);
    expect(screen.queryByTestId('antistatic-discharge-effect')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: galleryImages[1].alt }).closest('.product-detail-image')).not.toHaveClass('has-antistatic-effect');
  });

  test('keeps the existing single-image fallback when no gallery is provided', () => {
    render(<ProductDetail product={product} imageUrl="135.jpg" onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByRole('img', { name: /Editable product slot 135/i })).toHaveAttribute('src', '135.jpg');
    expect(screen.queryByRole('button', { name: /View product image/i })).not.toBeInTheDocument();
  });

  test('renders an accessible responsive product test video when configured', () => {
    const videoProduct = {
      ...product,
      id: '084',
      name: 'Heat-Resistant Welding Safety Shoes',
      video: {
        src: '/media/product-084-heat-resistant-welding-test.mp4',
        poster: '/media/product-084-heat-resistant-welding-test-poster.jpg',
      },
    };
    render(<ProductDetail product={videoProduct} imageUrl="084.jpg" onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Heat-resistant welding safety shoe demonstration' })).toBeInTheDocument();
    const video = screen.getByLabelText(/Heat-Resistant Welding Safety Shoes: Heat-resistant welding safety shoe demonstration/i);
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('preload', 'metadata');
    expect(video).toHaveAttribute('poster', videoProduct.video.poster);
    expect(video.querySelector('source')).toHaveAttribute('src', videoProduct.video.src);
  });

  test('resets the selected thumbnail when the product changes', () => {
    const firstGallery = [
      { src: '001-clean.png', alt: 'Product 001 clean view' },
      { src: '001-water.png', alt: 'Product 001 water-splash view' },
      { src: '001-outsole.png', alt: 'Product 001 outsole view' },
    ];
    const secondGallery = [
      { src: '002-clean.png', alt: 'Product 002 clean view' },
      { src: '002-detail.png', alt: 'Product 002 detail view' },
    ];
    const { rerender } = render(<ProductDetail product={{ ...product, id: '001' }} imageUrl="001.jpg" galleryImages={firstGallery} onBack={() => {}} onEnquire={() => {}} />);
    fireEvent.click(screen.getAllByRole('button', { name: /View product image/i })[2]);

    rerender(<ProductDetail product={{ ...product, id: '002' }} imageUrl="002.jpg" galleryImages={secondGallery} onBack={() => {}} onEnquire={() => {}} />);

    const thumbnails = screen.getAllByRole('button', { name: /View product image/i });
    expect(thumbnails[0]).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('img', { name: secondGallery[0].alt })).toHaveAttribute('src', secondGallery[0].src);
  });

  test('shows an explicit international size system when provided', () => {
    render(<ProductDetail product={{ ...product, sizeSystem: 'EU' }} imageUrl="135.jpg" onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByText('EU 36-46')).toBeInTheDocument();
  });

  test('shows a concise keyword-led product layout with China and US size equivalents', () => {
    const optimizedProduct = {
      ...product,
      id: '001',
      model: '001',
      name: "Men's Fashion Steel Toe Safety Shoes for Construction & Industrial Work",
      description: "Men's puncture-resistant industrial work shoes with a steel toe cap, microfiber leather upper and rubber outsole. OEM/ODM customization available.",
      function: 'STEEL TOE CAP + STEEL PUNCTURE-RESISTANT MIDSOLE',
      upperMaterial: 'MICROFIBER LEATHER',
      sizeSystem: 'CHINA',
      sizeOptions: [
        { china: '36', usMen: '4' },
        { china: '46', usMen: '12' },
      ],
      hideConfigurationNote: true,
      displayModel: 'NSD-001',
      isPlaceholder: false,
    };

    render(<ProductDetail product={optimizedProduct} imageUrl="001.jpg" onBack={() => {}} onEnquire={() => {}} />);

    expect(screen.getByRole('heading', { name: optimizedProduct.name })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Product 001' })).not.toBeInTheDocument();
    expect(screen.getByText('MODEL / NSD-001')).toBeInTheDocument();
    expect(screen.getByText('Upper material')).toBeInTheDocument();
    expect(screen.getByText('MICROFIBER LEATHER')).toBeInTheDocument();
    expect(screen.getByText('CHINA 36')).toBeInTheDocument();
    expect(screen.getByText("US Men's 4")).toBeInTheDocument();
    expect(screen.getByText('CHINA 46')).toBeInTheDocument();
    expect(screen.getByText("US Men's 12")).toBeInTheDocument();
    expect(screen.queryByText(/Catalogue-listed configuration/)).not.toBeInTheDocument();
  });

  test('translates shared labels and product detail copy together', () => {
    render(<ProductDetail product={{ ...product, name: 'Steel Toe Safety Shoes', function: 'STEEL TOE CAP + PUNCTURE-RESISTANT MIDSOLE', upperMaterial: 'MICROFIBER LEATHER', material: 'RUBBER OUTSOLE', tags: ['impact-puncture'] }} imageUrl="135.jpg" onBack={() => {}} onEnquire={() => {}} t={createTranslator('it')} language="it" />);
    expect(screen.getByRole('heading', { name: 'Prodotto 135' })).toBeInTheDocument();
    expect(screen.getByText('Materiale suola')).toBeInTheDocument();
    expect(screen.getByText('Configurazione di catalogo: confermare struttura, prove e documenti per l’ordine previsto.')).toBeInTheDocument();
    expect(screen.getByText(/Adatte a cantieri/)).toBeInTheDocument();
    expect(screen.getByText(/suola in gomma/i, { selector: 'dd' })).toBeInTheDocument();
    expect(screen.queryByText('Reserved for a new product.')).not.toBeInTheDocument();
  });
});
