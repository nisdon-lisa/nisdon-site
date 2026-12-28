import { useEffect, useMemo, useState } from 'react';
import { createTranslator } from '../i18n';
import { localizeProductDetail } from '../i18n/productDetailLocalization';
import './catalogue.css';

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#e9edf0"/><path d="M400 560h400l-70 100H470z" fill="#9ba7ae"/><circle cx="510" cy="660" r="38" fill="#071b2b"/><circle cx="700" cy="660" r="38" fill="#071b2b"/><text x="600" y="390" text-anchor="middle" font-family="Arial" font-size="42" font-weight="700" fill="#52616a">NISDON PRODUCT IMAGE</text><text x="600" y="450" text-anchor="middle" font-family="Arial" font-size="24" fill="#7a878e">Replace this image in the content editor</text></svg>`;
export const catalogueImageFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;

export default function CatalogueBrowser({
  products,
  categories,
  initialCategory = 'all',
  resolveImage,
  onSelect,
  pageSize = 24,
  t = createTranslator('en'),
  language = 'en',
}) {
  const [query, setQuery] = useState('');
  const validInitialCategory = categories.some((category) => category.id === initialCategory && category.visible !== false) ? initialCategory : 'all';
  const [activeCategory, setActiveCategory] = useState(validInitialCategory);
  const [page, setPage] = useState(1);

  const visibleCategories = categories.filter((category) => category.visible !== false);
  const localizedProducts = useMemo(() => products.map((product) => ({
    source: product,
    display: localizeProductDetail(product, language),
  })), [language, products]);
  const filteredProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return localizedProducts.filter(({ source, display }) => {
      const matchesCategory = activeCategory === 'all' || source.tags?.includes(activeCategory);
      const matchesSearch = !needle || [source.id, source.model, source.name, source.function, source.material, display.name, display.function, display.material]
        .some((value) => String(value ?? '').toLowerCase().includes(needle));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, localizedProducts, query]);

  useEffect(() => { setPage(1); }, [activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageProducts = filteredProducts.slice(startIndex, startIndex + pageSize);
  const rangeStart = filteredProducts.length ? startIndex + 1 : 0;
  const rangeEnd = Math.min(startIndex + pageSize, filteredProducts.length);

  return (
    <section className="catalogue-browser" aria-label={t('catalogue.label')}>
      <div className="catalogue-toolbar">
        <label className="catalogue-search">
          <span>{t('catalogue.search')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('catalogue.searchPlaceholder')}
          />
        </label>
        <p className="catalogue-count" aria-live="polite">{t('catalogue.resultCount', { start: rangeStart, end: rangeEnd, count: filteredProducts.length })}</p>
      </div>

      <div className="catalogue-filters" aria-label={t('catalogue.filters')}>
        {visibleCategories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={activeCategory === category.id ? 'active' : ''}
            aria-pressed={activeCategory === category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {t(`categories.${category.id}`) || category.label}
          </button>
        ))}
      </div>

      {pageProducts.length ? (
        <div className="catalogue-grid">
          {pageProducts.map(({ source, display }) => (
            <article className={`catalogue-card${source.isPlaceholder ? ' placeholder-card' : ''}`} key={source.id}>
              <button type="button" className="catalogue-card-media" aria-label={t('catalogue.viewProduct', { id: source.id })} onClick={() => onSelect(source)}>
                <img src={resolveImage(source)} alt={t('catalogue.productAlt', { name: display.name, id: source.id })} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = catalogueImageFallback; }} />
                <span className="catalogue-number">{source.id}</span>
                {source.isPlaceholder && <span className="placeholder-badge">{t('catalogue.openSlot')}</span>}
              </button>
              <div className="catalogue-card-copy">
                <p>{display.function}</p>
                <h3>{display.name}</h3>
                <dl>
                  <div><dt>{t('catalogue.outsole')}</dt><dd>{display.material}</dd></div>
                  <div><dt>{t('catalogue.size')}</dt><dd>{source.size}</dd></div>
                </dl>
                <button type="button" className="catalogue-link" onClick={() => onSelect(source)}>{t('catalogue.viewDetails')} <span aria-hidden="true">↗</span></button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty"><h3>{t('catalogue.emptyTitle')}</h3><p>{t('catalogue.emptyCopy')}</p></div>
      )}

      {totalPages > 1 && (
        <nav className="catalogue-pagination" aria-label={t('catalogue.pages')}>
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1}>{t('catalogue.previous')}</button>
          <span>{t('catalogue.page', { page: safePage, total: totalPages })}</span>
          <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={safePage === totalPages}>{t('catalogue.next')}</button>
        </nav>
      )}
    </section>
  );
}
