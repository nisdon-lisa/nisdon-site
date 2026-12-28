import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import SeoLandingPage from './SeoLandingPage';

afterEach(cleanup);

const product = { id: '006', name: 'Breathable Steel Toe Safety Shoes', model: '006', function: 'STEEL TOE CAP', description: 'Catalogue verified steel toe construction.' };

describe('SeoLandingPage', () => {
  test('renders one buyer-focused H1, FAQs, verified products and inquiry CTA', () => {
    const navigate = vi.fn();
    render(<SeoLandingPage pageId="steel-toe" language="en" products={[product]} navigate={navigate} resolveImage={() => '/shoe.jpg'} />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: /steel toe safety shoes/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /catalogue-verified steel toe options/i })).toBeInTheDocument();
    expect(document.querySelectorAll('.seo-faq-item').length).toBeGreaterThanOrEqual(3);
    fireEvent.click(screen.getByRole('link', { name: /request a steel toe quotation/i }));
    expect(navigate).toHaveBeenCalledWith('/contact');
  });

  test('shows the mandatory electrical configuration warning', () => {
    render(<SeoLandingPage pageId="electrical-insulation" language="en" products={[]} navigate={() => {}} resolveImage={() => ''} />);
    expect(screen.getByText(/confirm the model, configuration, applicable standard, test documentation, destination market and workplace/i)).toBeInTheDocument();
  });

  test('uses native product and inquiry links and localizes Chinese product copy', () => {
    render(<SeoLandingPage pageId="steel-toe" language="zh" products={[product]} navigate={() => {}} resolveImage={() => '/shoe.jpg'} />);
    expect(screen.getByRole('link', { name: /钢包头防刺穿劳保鞋/i })).toHaveAttribute('href', '/products/006');
    expect(screen.getByRole('link', { name: /获取钢包头劳保鞋报价/i })).toHaveAttribute('href', '/contact');
  });
});
