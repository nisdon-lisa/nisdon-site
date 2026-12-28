import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import InsulationSparkEffect, { appendSparkBurst } from './InsulationSparkEffect';

const createCanvasContext = () => ({
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  setTransform: vi.fn(),
  createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  save: vi.fn(),
  restore: vi.fn(),
  globalAlpha: 1,
  lineCap: 'round',
  lineWidth: 1,
  strokeStyle: '#fff',
  fillStyle: '#fff',
  shadowBlur: 0,
  shadowColor: '#fff',
});

let resizeCallback;
let animationCallback;
let getContextSpy;

beforeEach(() => {
  resizeCallback = undefined;
  animationCallback = undefined;
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('hover: hover'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  global.ResizeObserver = class {
    constructor(callback) { resizeCallback = callback; }
    observe() {}
    disconnect() {}
  };
  window.requestAnimationFrame = vi.fn((callback) => {
    animationCallback = callback;
    return 1;
  });
  window.cancelAnimationFrame = vi.fn();
  getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(createCanvasContext());
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('InsulationSparkEffect', () => {
  test('renders only when enabled in a fine-pointer motion-safe environment', () => {
    const { rerender } = render(<div><InsulationSparkEffect enabled={false} /></div>);
    expect(screen.queryByTestId('insulation-spark-canvas')).not.toBeInTheDocument();

    rerender(<div><InsulationSparkEffect enabled /></div>);
    expect(screen.getByTestId('insulation-spark-canvas')).toBeInTheDocument();
  });

  test('does not render for reduced motion or coarse pointers', () => {
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const { rerender } = render(<div><InsulationSparkEffect enabled /></div>);
    expect(screen.queryByTestId('insulation-spark-canvas')).not.toBeInTheDocument();

    window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    rerender(<div><InsulationSparkEffect enabled /></div>);
    expect(screen.queryByTestId('insulation-spark-canvas')).not.toBeInTheDocument();
  });

  test('caps repeated spark bursts at seventy particles', () => {
    let particles = [];
    for (let index = 0; index < 20; index += 1) {
      particles = appendSparkBurst(particles, { x: 100, y: 60 }, () => 0.5);
    }
    expect(particles).toHaveLength(70);
  });

  test('syncs canvas resolution and draws after pointer movement', () => {
    const context = createCanvasContext();
    getContextSpy.mockReturnValue(context);
    render(<div data-testid="spark-host"><InsulationSparkEffect enabled /></div>);

    const host = screen.getByTestId('spark-host');
    vi.spyOn(host, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 320, height: 180, right: 320, bottom: 180 });
    resizeCallback?.();

    const canvas = screen.getByTestId('insulation-spark-canvas');
    expect(canvas.width).toBe(320);
    expect(canvas.height).toBe(180);

    fireEvent.pointerMove(host, { clientX: 160, clientY: 90, pointerType: 'mouse' });
    expect(window.requestAnimationFrame).toHaveBeenCalled();
    animationCallback?.(16);
    expect(context.stroke).toHaveBeenCalled();
  });

  test('keeps the product image usable when canvas context is unavailable', () => {
    getContextSpy.mockReturnValue(null);
    expect(() => render(<div><InsulationSparkEffect enabled /></div>)).not.toThrow();
    expect(screen.getByTestId('insulation-spark-canvas')).toBeInTheDocument();
  });
});
