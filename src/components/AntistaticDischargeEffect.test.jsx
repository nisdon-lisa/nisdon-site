import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import AntistaticDischargeEffect from './AntistaticDischargeEffect';

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  if (originalMatchMedia) window.matchMedia = originalMatchMedia;
  else delete window.matchMedia;
});

const enableFinePointer = ({ reducedMotion = false } = {}) => {
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('prefers-reduced-motion') ? reducedMotion : true,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
};

describe('AntistaticDischargeEffect', () => {
  test('tracks the pointer and discharges static energy at the click position', () => {
    vi.useFakeTimers();
    enableFinePointer();
    render(<div data-testid="host"><AntistaticDischargeEffect enabled /></div>);

    const host = screen.getByTestId('host');
    const effect = screen.getByTestId('antistatic-discharge-effect');
    Object.defineProperty(host, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ left: 10, top: 20, width: 200, height: 100, right: 210, bottom: 120 }),
    });

    fireEvent.pointerMove(host, { clientX: 60, clientY: 45, pointerType: 'mouse' });
    expect(effect).toHaveClass('is-tracking');
    expect(effect.style.getPropertyValue('--antistatic-x')).toBe('25%');
    expect(effect.style.getPropertyValue('--antistatic-y')).toBe('25%');

    fireEvent.pointerDown(host, { clientX: 160, clientY: 95, pointerType: 'mouse' });
    expect(effect).toHaveClass('is-discharging');
    expect(host).toHaveClass('is-antistatic-discharging');
    expect(effect.style.getPropertyValue('--antistatic-x')).toBe('75%');
    expect(effect.style.getPropertyValue('--antistatic-y')).toBe('75%');

    vi.advanceTimersByTime(980);
    expect(effect).not.toHaveClass('is-discharging');
    expect(host).not.toHaveClass('is-antistatic-discharging');
  });

  test('stays disabled for reduced-motion users and when the product effect is off', () => {
    enableFinePointer({ reducedMotion: true });
    const { rerender } = render(<div><AntistaticDischargeEffect enabled /></div>);
    expect(screen.queryByTestId('antistatic-discharge-effect')).not.toBeInTheDocument();

    enableFinePointer();
    rerender(<div><AntistaticDischargeEffect enabled={false} /></div>);
    expect(screen.queryByTestId('antistatic-discharge-effect')).not.toBeInTheDocument();
  });

  test('keeps the ambient static-dissipation field visible on coarse pointers', () => {
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('prefers-reduced-motion') ? false : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { container } = render(<div><AntistaticDischargeEffect enabled /></div>);
    expect(screen.getByTestId('antistatic-discharge-effect')).toBeInTheDocument();
    expect(container.querySelectorAll('.antistatic-flow')).toHaveLength(3);
    expect(container.querySelectorAll('.antistatic-ground-ripple')).toHaveLength(2);
    expect(container.querySelectorAll('.antistatic-ground-current-field i')).toHaveLength(8);
  });
});
