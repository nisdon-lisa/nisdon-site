import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import HeatResistantEffect from './HeatResistantEffect';

describe('HeatResistantEffect', () => {
  test('renders only when the heat-resistant effect is enabled', () => {
    const { rerender } = render(<HeatResistantEffect enabled={false} />);
    expect(screen.queryByTestId('heat-resistant-effect')).not.toBeInTheDocument();

    rerender(<HeatResistantEffect enabled />);
    const effect = screen.getByTestId('heat-resistant-effect');
    expect(effect).toBeInTheDocument();
    expect(effect.tagName).toBe('CANVAS');
    expect(effect).toHaveClass('heat-spark-canvas');
  });
});
