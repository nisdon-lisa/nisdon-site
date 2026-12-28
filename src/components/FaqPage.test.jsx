import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import FaqPage from './FaqPage';
import { createTranslator } from '../i18n';

afterEach(cleanup);

describe('FaqPage', () => {
  test('renders 15 localized questions with persistent collapsed answer regions', () => {
    render(<FaqPage navigate={vi.fn()} t={createTranslator('en')} language="en" />);
    const toggles = screen.getAllByRole('button', { name: /^Show answer:/ });
    expect(toggles).toHaveLength(15);
    toggles.forEach((toggle) => {
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(document.getElementById(toggle.getAttribute('aria-controls'))).toHaveAttribute('hidden');
    });
  });

  test('combines topic and answer-text search, then clears an empty result', () => {
    render(<FaqPage navigate={vi.fn()} t={createTranslator('en')} language="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Professional knowledge' }));
    expect(screen.getAllByRole('button', { name: /^Show answer:/ })).toHaveLength(5);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search questions and answers…' }), { target: { value: 'resistance ranges' } });
    expect(screen.getByRole('heading', { name: /anti-static, ESD/i })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Show answer:/ })).toHaveLength(1);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'not-a-real-question' } });
    expect(screen.getByRole('heading', { name: 'No matching questions' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getAllByRole('button', { name: /^Show answer:/ })).toHaveLength(15);
  });

  test('recomputes search results when the locale changes', () => {
    const { rerender } = render(<FaqPage navigate={vi.fn()} t={createTranslator('en')} language="en" />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '定制' } });
    expect(screen.getByRole('heading', { name: 'No matching questions' })).toBeInTheDocument();
    rerender(<FaqPage navigate={vi.fn()} t={createTranslator('zh')} language="zh" />);
    expect(screen.getByRole('heading', { name: '劳保鞋可以定制吗？' })).toBeInTheDocument();
  });

  test('keeps multiple answers open with localized accessible labels', () => {
    render(<FaqPage navigate={vi.fn()} t={createTranslator('en')} language="en" />);
    const first = screen.getByRole('button', { name: 'Show answer: Can safety footwear be customized?' });
    const second = screen.getByRole('button', { name: 'Show answer: How should I request a quotation?' });
    fireEvent.click(first);
    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAccessibleName('Hide answer: Can safety footwear be customized?');
  });

  test('renders the approved hero, trust statements and message-form slot', () => {
    const { container } = render(<FaqPage navigate={vi.fn()} t={createTranslator('en')} language="en" />);
    expect(screen.getByRole('heading', { name: 'Answers before you order.', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Clear specifications')).toBeInTheDocument();
    expect(screen.getByText('Export coordination')).toBeInTheDocument();
    expect(screen.getByText('Quality visibility')).toBeInTheDocument();
    expect(container.querySelector('.faq-message-slot')).toBeInTheDocument();
  });

  test('isolates technical standards left-to-right in Arabic answers', () => {
    render(<FaqPage t={createTranslator('ar')} language="ar" />);
    fireEvent.click(screen.getByRole('button', { name: /ما معايير السلامة/ }));
    expect(screen.getByText('EN ISO 20345')).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText('ASTM')).toHaveAttribute('dir', 'ltr');
  });
});
