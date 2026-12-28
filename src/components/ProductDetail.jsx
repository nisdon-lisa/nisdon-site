import { useEffect, useRef, useState } from 'react';
import { catalogueImageFallback } from './CatalogueBrowser';
import InsulationSparkEffect from './InsulationSparkEffect';
import ImpactHammerEffect from './ImpactHammerEffect';
import AntistaticDischargeEffect from './AntistaticDischargeEffect';
import { createTranslator } from '../i18n';
import { localizeProductDetail } from '../i18n/productDetailLocalization';
import LocalizedGalleryArtwork from './LocalizedGalleryArtwork';
import StandardsReference from './StandardsReference';

const detailSectionCopy = {
  en: ['PRODUCT OVERVIEW', 'TECHNICAL DETAILS', 'Product specifications', 'Product information', 'Product highlights'],
  zh: ['产品概述', '技术参数', '产品规格', '产品信息', '产品亮点'],
  ar: ['نظرة عامة على المنتج', 'التفاصيل الفنية', 'مواصفات المنتج', 'معلومات المنتج', 'مزايا المنتج'],
  de: ['PRODUKTÜBERSICHT', 'TECHNISCHE DETAILS', 'Produktspezifikationen', 'Produktinformationen', 'Produktvorteile'],
  it: ['PANORAMICA PRODOTTO', 'DETTAGLI TECNICI', 'Specifiche prodotto', 'Informazioni prodotto', 'Vantaggi prodotto'],
  pl: ['PRZEGLĄD PRODUKTU', 'DANE TECHNICZNE', 'Specyfikacja produktu', 'Informacje o produkcie', 'Najważniejsze cechy'],
  vi: ['TỔNG QUAN SẢN PHẨM', 'THÔNG SỐ KỸ THUẬT', 'Thông số sản phẩm', 'Thông tin sản phẩm', 'Điểm nổi bật'],
  km: ['ទិដ្ឋភាពទូទៅនៃផលិតផល', 'ព័ត៌មានបច្ចេកទេស', 'លក្ខណៈបច្ចេកទេសផលិតផល', 'ព័ត៌មានផលិតផល', 'ចំណុចសំខាន់ៗ'],
};

const productVideoCopy = {
  en: ['PRODUCT TEST VIDEO', 'Heat-resistant welding safety shoe demonstration'],
  zh: ['产品测试视频', '耐高温焊工作业鞋演示'],
  ar: ['فيديو اختبار المنتج', 'عرض توضيحي لحذاء لحام مقاوم للحرارة'],
  de: ['PRODUKTTESTVIDEO', 'Vorführung hitzebeständiger Schweißerschuhe'],
  it: ['VIDEO TEST PRODOTTO', 'Dimostrazione di calzature da saldatura resistenti al calore'],
  pl: ['FILM Z TESTU PRODUKTU', 'Prezentacja żaroodpornego obuwia spawalniczego'],
  vi: ['VIDEO KIỂM TRA SẢN PHẨM', 'Trình diễn giày bảo hộ hàn chịu nhiệt'],
  km: ['វីដេអូសាកល្បងផលិតផល', 'ការបង្ហាញស្បែកជើងផ្សារធន់នឹងកម្ដៅ'],
};

export default function ProductDetail({ product, imageUrl, galleryImages = [], onBack, onEnquire, onNavigate = () => {}, t = createTranslator('en'), language = 'en' }) {
  const [overviewLabel, technicalLabel, specificationsLabel, informationLabel, highlightsLabel] = detailSectionCopy[language] ?? detailSectionCopy.en;
  const displayedProduct = localizeProductDetail(product, language);
  const [videoLabel, videoCaption] = productVideoCopy[language] ?? productVideoCopy.en;
  const hasInternationalSizes = Array.isArray(product.sizeOptions) && product.sizeOptions.length > 0;
  const fallbackImage = { src: imageUrl, alt: t('catalogue.productAlt', { name: displayedProduct.name, id: product.id }) };
  const images = galleryImages.length > 0 ? galleryImages : [fallbackImage];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const imageFrameRef = useRef(null);
  const resetZoomOrigin = (element = imageFrameRef.current) => {
    element?.style.setProperty('--zoom-x', '50%');
    element?.style.setProperty('--zoom-y', '50%');
    element?.style.setProperty('--lens-x', '50%');
    element?.style.setProperty('--lens-y', '50%');
    element?.classList.remove('is-zooming');
  };
  useEffect(() => {
    setSelectedImageIndex(0);
    resetZoomOrigin();
  }, [product.id]);
  const selectedImage = images[selectedImageIndex] ?? images[0] ?? fallbackImage;
  const showInsulationSparks = product.sparkEffect === true && selectedImageIndex === 0;
  const showImpactHammer = product.hammerEffect === true && selectedImageIndex === 0;
  const showAntistaticDischarge = product.antistaticEffect === true && selectedImageIndex === 0;
  const isZoomable = selectedImageIndex > 0;
  const clampPercentage = (value) => Math.min(100, Math.max(0, value));
  const handleZoomMove = (event) => {
    if (!isZoomable) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = clampPercentage(((event.clientX - bounds.left) / bounds.width) * 100);
    const y = clampPercentage(((event.clientY - bounds.top) / bounds.height) * 100);
    event.currentTarget.style.setProperty('--zoom-x', `${x}%`);
    event.currentTarget.style.setProperty('--zoom-y', `${y}%`);
    event.currentTarget.style.setProperty('--lens-x', `${Math.min(86, Math.max(14, x))}%`);
    event.currentTarget.style.setProperty('--lens-y', `${Math.min(82, Math.max(18, y))}%`);
    event.currentTarget.classList.add('is-zooming');
  };
  const selectGalleryImage = (index) => {
    resetZoomOrigin();
    setSelectedImageIndex(index);
  };
  const useCatalogueFallback = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = catalogueImageFallback;
  };

  return (
    <main className="product-detail-page">
      <button type="button" className="back-button" aria-label={t('product.back')} onClick={onBack}>← {t('product.back')}</button>
      <section className="product-detail-layout">
        <div className="product-detail-media">
          <div
            ref={imageFrameRef}
            className={`product-detail-image${isZoomable ? ' is-zoomable' : ''}${showImpactHammer ? ' has-hammer-effect' : ''}${showAntistaticDischarge ? ' has-antistatic-effect' : ''}`}
            onMouseMove={handleZoomMove}
            onMouseLeave={(event) => resetZoomOrigin(event.currentTarget)}
          >
            <LocalizedGalleryArtwork
              className="product-detail-primary-image"
              image={selectedImage}
              onLoadError={useCatalogueFallback}
            />
            {isZoomable && (
              <div className="product-detail-zoom-lens" data-testid="product-zoom-lens" aria-hidden="true">
                <LocalizedGalleryArtwork image={selectedImage} decorative onLoadError={useCatalogueFallback} />
              </div>
            )}
            <InsulationSparkEffect enabled={showInsulationSparks} />
            <AntistaticDischargeEffect enabled={showAntistaticDischarge} />
            <ImpactHammerEffect enabled={showImpactHammer} />
            <span>{product.id}</span>
          </div>
          {images.length > 1 && (
            <div className="product-detail-thumbnails" aria-label={`Product ${product.id} image gallery`}>
              {images.map((image, index) => (
                <button
                  type="button"
                  className="product-detail-thumbnail"
                  aria-label={`View product image ${index + 1}: ${image.alt}`}
                  aria-current={selectedImageIndex === index ? 'true' : undefined}
                  onClick={() => selectGalleryImage(index)}
                  key={`${image.src}-${index}`}
                >
                  <LocalizedGalleryArtwork image={image} decorative compact onLoadError={useCatalogueFallback} />
                </button>
              ))}
            </div>
          )}
          {product.video && (
            <section className="product-detail-video-card" aria-labelledby={`product-video-${product.id}`}>
              <div className="product-detail-video-heading">
                <p className="section-kicker orange">{videoLabel}</p>
                <h2 id={`product-video-${product.id}`}>{videoCaption}</h2>
              </div>
              <video
                controls
                playsInline
                preload="metadata"
                poster={product.video.poster}
                aria-label={`${displayedProduct.name}: ${videoCaption}`}
              >
                <source src={product.video.src} type="video/mp4" />
              </video>
            </section>
          )}
        </div>
        <div className={`product-detail-copy${hasInternationalSizes ? ' is-keyword-product' : ''}`}>
          <p className="section-kicker force-ltr">{hasInternationalSizes ? '' : 'NISDON / '}{t('product.catalogue')} {product.id}</p>
          <h1>{hasInternationalSizes ? displayedProduct.name : t('product.title', { id: product.id })}</h1>
          <p className="product-detail-name">{hasInternationalSizes ? `MODEL / ${product.displayModel ?? product.model}` : displayedProduct.name}</p>
          {product.isPlaceholder && <p className="editable-slot-label">{t('product.editable')}</p>}
          <div className="product-hero-function"><span>{t('product.function')}</span><strong>{displayedProduct.function}</strong></div>
          <StandardsReference language={language} compact />
          <button type="button" className="primary-action product-hero-enquire" aria-label={t('product.enquireLabel', { id: product.id })} onClick={() => onEnquire(product)}>{t('product.enquire')}</button>
        </div>
      </section>
      <section className="product-information" aria-label={informationLabel}>
        <div className="product-overview-panel">
          <div className="product-overview-copy"><p className="section-kicker orange">{displayedProduct.name}</p><h2>{overviewLabel}</h2><p className="product-detail-description">{displayedProduct.description}</p></div>
          {displayedProduct.highlights?.length > 0 && (
            <ul className="product-detail-highlights" aria-label={highlightsLabel}>
              {displayedProduct.highlights.map((highlight, index) => <li key={highlight}><span>{String(index + 1).padStart(2, '0')}</span><p>{highlight}</p></li>)}
            </ul>
          )}
        </div>
        <div className="product-technical-panel">
          <div className="product-technical-heading"><p className="section-kicker orange">{technicalLabel}</p><h2>{specificationsLabel}</h2></div>
          <dl className="product-specifications">
            {displayedProduct.upperMaterial && <div><dt>{t('product.upper')}</dt><dd>{displayedProduct.upperMaterial}</dd></div>}
            <div><dt>{t('product.material')}</dt><dd>{displayedProduct.material}</dd></div>
            <div><dt>{t('product.size')}</dt><dd>{product.sizeSystem ? `${product.sizeSystem} ${product.size}` : product.size}</dd></div>
            <div><dt>{t('product.number')}</dt><dd className="force-ltr">{product.displayModel ?? product.model}</dd></div>
          </dl>
          {hasInternationalSizes && (
            <section className="product-size-guide" aria-labelledby={`size-guide-${product.id}`}>
              <div className="product-size-guide-heading">
                <h2 id={`size-guide-${product.id}`}>{t('product.sizeGuide')}</h2>
                <span>{t('product.sizeGuideFormat')}</span>
              </div>
              <div className="product-size-options">
                {product.sizeOptions.map((option) => (
                  <div className="product-size-option" key={`${option.china}-${option.usMen}`}>
                    <strong>{product.sizeSystem} {option.china}</strong>
                    <small>{t('product.usMens')} {option.usMen}</small>
                  </div>
                ))}
              </div>
              <p>{t('product.sizeGuideNote')}</p>
            </section>
          )}
          {!product.hideConfigurationNote && <p className="configuration-note">{t('product.note')}</p>}
        </div>
      </section>
      <nav className="product-sourcing-support section-shell" aria-label="Product sourcing support">
        <a href="/factory-tour" onClick={(event) => { event.preventDefault(); onNavigate('/factory-tour'); }}>Factory Tour</a>
        <a href="/quality" onClick={(event) => { event.preventDefault(); onNavigate('/quality'); }}>Quality Control</a>
        <a href="/safety-footwear-oem-odm" onClick={(event) => { event.preventDefault(); onNavigate('/safety-footwear-oem-odm'); }}>OEM / ODM</a>
      </nav>
    </main>
  );
}
