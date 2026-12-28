import { catalogueImageFallback } from './CatalogueBrowser';

export default function ProductDetail({ product, imageUrl, onBack, onEnquire }) {
  return (
    <main className="product-detail-page">
      <button type="button" className="back-button" aria-label="Back to catalogue" onClick={onBack}>← Back to catalogue</button>
      <section className="product-detail-layout">
        <div className="product-detail-image">
          <img src={imageUrl} alt={`${product.name}, product ${product.id}`} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = catalogueImageFallback; }} />
          <span>{product.id}</span>
        </div>
        <div className="product-detail-copy">
          <p className="section-kicker">NISDON / CATALOGUE {product.id}</p>
          <h1>Product {product.id}</h1>
          <p className="product-detail-name">{product.name}</p>
          {product.isPlaceholder && <p className="editable-slot-label">Editable catalogue slot</p>}
          <p className="product-detail-description">{product.description}</p>
          <dl className="product-specifications">
            <div><dt>Catalogue function</dt><dd>{product.function}</dd></div>
            <div><dt>Outsole material</dt><dd>{product.material}</dd></div>
            <div><dt>Size range</dt><dd>{product.size}</dd></div>
            <div><dt>Product number</dt><dd>{product.model}</dd></div>
          </dl>
          <p className="configuration-note">Catalogue-listed configuration. Confirm construction, test basis and documentation for the intended order and work environment.</p>
          <button type="button" className="primary-action" aria-label={`Enquire about product ${product.id}`} onClick={() => onEnquire(product)}>Enquire about this product</button>
        </div>
      </section>
    </main>
  );
}
