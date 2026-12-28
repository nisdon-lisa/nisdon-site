import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import LanguageSelector from './LanguageSelector';

afterEach(cleanup);

describe('LanguageSelector', () => {
  test('shows the current language and all eight choices', () => {
    render(<LanguageSelector language="en" onChange={() => {}} />);
    const trigger = screen.getByRole('button', { name: /select language/i });
    expect(trigger).toHaveTextContent('English');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(screen.getByRole('listbox', { name: /languages/i })).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(8);
  });

  test('selects Arabic and closes without navigation', () => {
    const onChange = vi.fn();
    render(<LanguageSelector language="en" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /العربية/i }));
    expect(onChange).toHaveBeenCalledWith('ar');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  test('closes on Escape and outside interaction', () => {
    render(<div><LanguageSelector language="en" onChange={() => {}} /><button type="button">Outside</button></div>);
    const trigger = screen.getByRole('button', { name: /select language/i });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
