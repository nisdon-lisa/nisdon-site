import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import CatalogueBrowser from './CatalogueBrowser';
import { createTranslator } from '../i18n';

const products = Array.from({ length: 25 }, (_, index) => {
  const id = String(index + 1).padStart(3, '0');
  return {
    id,
    model: id,
    name: index === 9 ? 'Editable product slot 010' : `Safety shoe ${id}`,
    function: index % 2 ? 'IMPACT / PUNCTURE / INSULATION 6KV' : 'IMPACT / PUNCTURE',
    material: index % 2 ? 'RUBBER OUTSOLE' : 'INJECTED PU OUTSOLE',
    size: '36-46',
    image: `${id}.jpg`,
    isPlaceholder: index === 9,
    tags: index % 2 ? ['impact-puncture', 'insulation', 'rubber-outsole'] : ['impact-puncture', 'pu-outsole'],
  };
});

const categories = [
  { id: 'all', label: 'All products', visible: true },
  { id: 'insulation', label: 'Electrical insulation', visible: true },
  { id: 'pu-outsole', label: 'Injected PU outsole', visible: true },
];

afterEach(cleanup);

describe('CatalogueBrowser', () => {
  test('starts with a category selected from navigation', () => {
    render(<CatalogueBrowser products={products} categories={categories} initialCategory="insulation" resolveImage={(product) => product.image} onSelect={() => {}} pageSize={24} />);

    expect(screen.getByRole('button', { name: 'Electrical insulation' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(12);
  });

  test('renders products in catalogue order with pagination', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={12} />);

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(12);
    expect(cards[0]).toHaveTextContent('001');
    expect(cards[11]).toHaveTextContent('012');
    expect(screen.getByText('1–12 of 25')).toBeInTheDocument();
  });

  test('filters by category and searches by product number', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={24} />);

    fireEvent.click(screen.getByRole('button', { name: 'Electrical insulation' }));
    expect(screen.getAllByRole('article')).toHaveLength(12);
    expect(screen.queryByText('Safety shoe 001')).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '010' } });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('Editable product slot 010')).toBeInTheDocument();
  });

  test('opens the selected product and labels editable catalogue slots', () => {
    const onSelect = vi.fn();
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={onSelect} pageSize={12} />);

    expect(screen.getByText('Open product slot')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /view product 010/i }));
    expect(onSelect).toHaveBeenCalledWith(products[9]);
  });

  test('moves to the next catalogue page', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={12} />);

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getAllByRole('article')[0]).toHaveTextContent('013');
    expect(screen.getByText('13–24 of 25')).toBeInTheDocument();
  });

  test('shows an embedded fallback when a catalogue image cannot load', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={12} />);
    const image = screen.getByRole('img', { name: 'Safety shoe 001, product 001' });

    fireEvent.error(image);

    expect(image.getAttribute('src')).toMatch(/^data:image\/svg\+xml/);
  });

  test('translates catalogue controls while preserving filtering', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={24} t={createTranslator('it')} />);
    expect(screen.getByText('Cerca nel catalogo')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Isolamento elettrico' })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'not-found' } });
    expect(screen.getByText('Nessun prodotto corrispondente')).toBeInTheDocument();
  });

  test('translates product cards on every catalogue page', () => {
    render(<CatalogueBrowser products={products} categories={categories} resolveImage={(product) => product.image} onSelect={() => {}} pageSize={12} t={createTranslator('km')} language="km" />);

    expect(screen.getAllByRole('article')[0]).toHaveTextContent('ស្បែកជើងសុវត្ថិភាពក្បាលដែក');
    expect(screen.getAllByRole('article')[0]).toHaveTextContent('បាត PU');
    expect(screen.queryByText('Safety shoe 001')).not.toBeInTheDocument();
    expect(screen.queryByText('IMPACT / PUNCTURE')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /ទំព័របន្ទាប់/i }));
    expect(screen.getAllByRole('article')[0]).toHaveTextContent('ស្បែកជើងសុវត្ថិភាពក្បាលដែក');
    expect(screen.queryByText('Safety shoe 013')).not.toBeInTheDocument();
  });
});
