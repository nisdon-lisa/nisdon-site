import { useEffect, useMemo, useState } from 'react';
import './catalogue.css';

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#e9edf0"/><path d="M400 560h400l-70 100H470z" fill="#9ba7ae"/><circle cx="510" cy="660" r="38" fill="#071b2b"/><circle cx="700" cy="660" r="38" fill="#071b2b"/><text x="600" y="390" text-anchor="middle" font-family="Arial" font-size="42" font-weight="700" fill="#52616a">NISDON PRODUCT IMAGE</text><text x="600" y="450" text-anchor="middle" font-family="Arial" font-size="24" fill="#7a878e">Replace this image in the content editor</text></svg>`;
export const catalogueImageFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;

export default function CatalogueBrowser({
  products,
  categories,
  resolveImage,
  onSelect,
  pageSize = 24,
}) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [page, setPage] = useState(1);

  const visibleCategories = categories.filter((category) => category.visible !== false);
  const filteredProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.tags?.includes(activeCategory);
      const matchesSearch = !needle || [product.id, product.model, product.name, product.function, product.material]
        .some((value) => String(value ?? '').toLowerCase().includes(needle));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, products, query]);

  useEffect(() => { setPage(1); }, [activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageProducts = filteredProducts.slice(startIndex, startIndex + pageSize);
  const rangeStart = filteredProducts.length ? startIndex + 1 : 0;
  const rangeEnd = Math.min(startIndex + pageSize, filteredProducts.length);

  return (
    <section className="catalogue-browser" aria-label="Product catalogue">
      <div className="catalogue-toolbar">
        <label className="catalogue-search">
          <span>Search catalogue</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Product number, function or outsole"
          />
        </label>
        <p className="catalogue-count" aria-live="polite">{rangeStart}–{rangeEnd} of {filteredProducts.length}</p>
      </div>

      <div className="catalogue-filters" aria-label="Product filters">
        {visibleCategories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={activeCategory === category.id ? 'active' : ''}
            aria-pressed={activeCategory === category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      {pageProducts.length ? (
        <div className="catalogue-grid">
          {pageProducts.map((product) => (
            <article className={`catalogue-card${product.isPlaceholder ? ' placeholder-card' : ''}`} key={product.id}>
              <button type="button" className="catalogue-card-media" aria-label={`View product ${product.id}`} onClick={() => onSelect(product)}>
                <img src={resolveImage(product)} alt={`${product.name}, product ${product.id}`} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = catalogueImageFallback; }} />
                <span className="catalogue-number">{product.id}</span>
                {product.isPlaceholder && <span className="placeholder-badge">Open product slot</span>}
              </button>
              <div className="catalogue-card-copy">
                <p>{product.function}</p>
                <h3>{product.name}</h3>
                <dl>
                  <div><dt>Outsole</dt><dd>{product.material}</dd></div>
                  <div><dt>Size</dt><dd>{product.size}</dd></div>
                </dl>
                <button type="button" className="catalogue-link" onClick={() => onSelect(product)}>View details <span aria-hidden="true">↗</span></button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty"><h3>No matching products</h3><p>Try another product number, function, or outsole filter.</p></div>
      )}

      {totalPages > 1 && (
        <nav className="catalogue-pagination" aria-label="Catalogue pages">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1}>Previous page</button>
          <span>Page {safePage} / {totalPages}</span>
          <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={safePage === totalPages}>Next page</button>
        </nav>
      )}
    </section>
  );
}
