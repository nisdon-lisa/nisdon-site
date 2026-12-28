import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ProductDetail from './ProductDetail';

afterEach(cleanup);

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
});
