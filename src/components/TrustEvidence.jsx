export default function TrustEvidence({ items, className = '' }) {
  return (
    <div className={`trust-evidence-grid ${className}`.trim()}>
      {items.map((item, index) => (
        <figure className="factory-tour-stage" key={item.title}>
          <div className="trust-evidence-image"><img src={item.image} alt={item.alt} loading="lazy" width="960" height="720" /></div>
          <figcaption><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{item.title}</h2><p>{item.copy}</p></div></figcaption>
        </figure>
      ))}
    </div>
  );
}
