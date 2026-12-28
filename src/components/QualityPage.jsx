import { useState } from 'react';
import configurationImage from '../assets/factory-2026/protective-toe-cap-components.jpg';
import productionImage from '../assets/factory-2026/finished-footwear-inspection-area-branded.jpg';
import preShipmentImage from '../assets/factory-2026/pre-shipment-inspection-zone-branded.jpg';
import batchImage from '../assets/factory-2026-more/finished-safety-shoes-batch.jpg';
import laboratoryImage from '../assets/factory-supplied-2026/safety-footwear-quality-testing-laboratory.png';
import inspectionWorkshopImage from '../assets/factory-supplied-2026/export-safety-shoe-cartons-inspection.png';

const qualityCards = [
  { id: 'configuration', image: configurationImage },
  { id: 'production', image: productionImage },
  { id: 'preShipment', image: preShipmentImage },
  { id: 'batchControl', image: batchImage },
  { id: 'laboratory', image: laboratoryImage },
  { id: 'inspectionWorkshop', image: inspectionWorkshopImage },
];

const interpolate = (template, values) => Object.entries(values).reduce(
  (result, [key, value]) => result.replace(`{${key}}`, value),
  template,
);

export default function QualityPage({ navigate, t }) {
  const [expanded, setExpanded] = useState(() => new Set());

  const toggle = (id) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <main className="information-page quality-page">
      <section className="interior-hero section-shell">
        <p className="section-kicker orange">QUALITY CONTROL</p>
        <h1>{t('quality.title')}</h1>
        <p>{t('quality.copy')}</p>
      </section>

      <section className="quality-grid section-shell">
        {qualityCards.map(({ id, image, supportImage }) => {
          const title = t(`quality.card.${id}.title`);
          const isExpanded = expanded.has(id);
          const detailsId = `quality-details-${id === 'preShipment' ? 'pre-shipment' : id}`;
          const controlLabel = interpolate(
            t(`quality.toggle.${isExpanded ? 'collapse' : 'expand'}`),
            { title },
          );

          return (
            <article className={`quality-card${isExpanded ? ' is-expanded' : ''}`} key={id}>
              <button
                type="button"
                className="quality-card-toggle"
                aria-expanded={isExpanded}
                aria-controls={detailsId}
                aria-label={controlLabel}
                onClick={() => toggle(id)}
              >
                <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
              </button>
              <div className="quality-card-media">
                <img src={image} alt={t(`quality.card.${id}.alt`)} loading="lazy" width="960" height="720" />
              </div>
              <div className="quality-card-copy">
                <h2>{title}</h2>
                <p>{t(`quality.card.${id}.copy`)}</p>
              </div>
              {isExpanded && (
                <div className="quality-card-details" id={detailsId}>
                  {supportImage && (
                    <img
                      src={supportImage}
                      alt={t(`quality.card.${id}.supportAlt`)}
                      loading="lazy"
                    />
                  )}
                  <p>{t(`quality.card.${id}.details`)}</p>
                </div>
              )}
            </article>
          );
        })}
      </section>

      <div className="information-action section-shell">
        <a className="outline-action" href="/factory-tour" onClick={(event) => { event.preventDefault(); navigate('/factory-tour'); }}>Factory Tour</a>
        <button type="button" className="primary-action" onClick={() => navigate('/contact')}>
          {t('info.contactSales')}
        </button>
      </div>
    </main>
  );
}
