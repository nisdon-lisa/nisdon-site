import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import QualityPage from './QualityPage';

afterEach(cleanup);

const copy = {
  'quality.title': 'Quality assurance',
  'quality.copy': 'Clear checks connect confirmed requirements with production and shipment preparation.',
  'quality.card.configuration.title': 'Configuration review',
  'quality.card.configuration.copy': 'Confirm construction and materials before sampling.',
  'quality.card.configuration.details': 'Review the finished sample against the agreed configuration.',
  'quality.card.configuration.alt': 'Safety footwear sample reviewed on the production line',
  'quality.card.production.title': 'Production checks',
  'quality.card.production.copy': 'Finished pairs receive line-side appearance checking and trimming.',
  'quality.card.production.details': 'Each finished pair is handled individually for visible finishing checks.',
  'quality.card.production.alt': 'Worker checking and trimming each finished safety shoe on the production line',
  'quality.card.production.supportAlt': 'Worker holding a finished safety shoe during line-side inspection',
  'quality.card.preShipment.title': 'Pre-shipment confirmation',
  'quality.card.preShipment.copy': 'Packed cartons are organized for final order confirmation.',
  'quality.card.preShipment.details': 'Order packaging remains visible before shipment preparation.',
  'quality.card.preShipment.alt': 'Packed footwear cartons organized before shipment',
  'quality.card.batchControl.title': 'Batch organisation & release',
  'quality.card.batchControl.copy': 'Finished safety shoes are grouped by production batch.',
  'quality.card.batchControl.details': 'Batch staging supports final release checks.',
  'quality.card.batchControl.alt': 'Finished black safety shoes organised by production batch on factory racks',
  'quality.toggle.expand': 'Show details for {title}',
  'quality.toggle.collapse': 'Hide details for {title}',
  'info.contactSales': 'Contact export sales',
};

const t = (key) => copy[key] ?? key;

describe('QualityPage', () => {
  test('renders four verified quality cards with lazy-loaded real photos', () => {
    render(<QualityPage navigate={vi.fn()} t={t} />);

    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'Configuration review' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Production checks' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pre-shipment confirmation' })).toBeInTheDocument();

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(6);
    images.forEach((image) => expect(image).toHaveAttribute('loading', 'lazy'));
    expect(screen.getByRole('img', { name: copy['quality.card.production.alt'] })).toHaveAttribute(
      'src',
      expect.stringContaining('finished-footwear-inspection-area-branded.jpg'),
    );
  });

  test('toggles cards independently and exposes their expanded state', () => {
    render(<QualityPage navigate={vi.fn()} t={t} />);

    const productionToggle = screen.getByRole('button', { name: 'Show details for Production checks' });
    const shipmentToggle = screen.getByRole('button', { name: 'Show details for Pre-shipment confirmation' });
    expect(productionToggle).toHaveAttribute('aria-expanded', 'false');
    expect(shipmentToggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(productionToggle);
    fireEvent.click(shipmentToggle);

    expect(productionToggle).toHaveAttribute('aria-expanded', 'true');
    expect(shipmentToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(copy['quality.card.production.details'])).toBeInTheDocument();
    expect(screen.getByText(copy['quality.card.preShipment.details'])).toBeInTheDocument();
  });

  test('uses native buttons linked to controlled detail regions', () => {
    render(<QualityPage navigate={vi.fn()} t={t} />);

    const toggle = screen.getByRole('button', { name: 'Show details for Production checks' });
    expect(toggle.tagName).toBe('BUTTON');
    expect(toggle).toHaveAttribute('aria-controls', 'quality-details-production');
    fireEvent.click(toggle);
    expect(document.getElementById('quality-details-production')).toBeInTheDocument();
  });

  test('omits secondary media when a card has no approved auxiliary photo', () => {
    render(<QualityPage navigate={vi.fn()} t={t} />);

    const shipmentCard = screen.getByRole('heading', { name: 'Pre-shipment confirmation' }).closest('article');
    fireEvent.click(within(shipmentCard).getByRole('button'));

    expect(within(shipmentCard).getAllByRole('img')).toHaveLength(1);
    expect(within(shipmentCard).queryByRole('img', { name: /support/i })).not.toBeInTheDocument();
  });
});
