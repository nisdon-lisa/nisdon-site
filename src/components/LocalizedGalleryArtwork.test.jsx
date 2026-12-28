import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import LocalizedGalleryArtwork from './LocalizedGalleryArtwork';

afterEach(cleanup);

const arabicArtwork = {
  language: 'ar',
  direction: 'rtl',
  regions: [{
    x: 0, y: 0, width: 100, height: 24, tone: 'dark', align: 'start', size: 'standard', masked: true,
    text: ['عزل كهربائي 10KV', 'حماية للعمل الصناعي'],
  }],
};

describe('LocalizedGalleryArtwork', () => {
  test('renders localized mask copy with direction and protected technical tokens', () => {
    render(<LocalizedGalleryArtwork image={{ src: '/shoe.jpg', alt: 'Safety shoe', artwork: arabicArtwork }} />);

    const artwork = screen.getByTestId('localized-gallery-artwork');
    expect(artwork).toHaveAttribute('dir', 'rtl');
    expect(artwork).toHaveAttribute('lang', 'ar');
    expect(screen.getByText('10KV')).toHaveClass('force-ltr');
    expect(screen.getAllByTestId('localized-gallery-region')).toHaveLength(1);
  });

  test('uses compact, non-interactive regions in thumbnails', () => {
    render(<LocalizedGalleryArtwork compact image={{ src: '/shoe.jpg', alt: '', artwork: arabicArtwork }} decorative />);

    expect(screen.getByTestId('localized-gallery-artwork')).toHaveClass('is-compact');
    expect(screen.getByTestId('localized-gallery-region')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('presentation')).toHaveAttribute('alt', '');
  });

  test('suppresses stale overlays after the source image fails', () => {
    const onLoadError = vi.fn();
    render(<LocalizedGalleryArtwork image={{ src: '/missing.jpg', alt: 'Missing shoe', artwork: arabicArtwork }} onLoadError={onLoadError} />);

    fireEvent.error(screen.getByRole('img', { name: 'Missing shoe' }));

    expect(onLoadError).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('localized-gallery-region')).not.toBeInTheDocument();
  });

  test('marks long localized copy for constrained wrapping', () => {
    const artwork = {
      language: 'de', direction: 'ltr',
      regions: [{ ...arabicArtwork.regions[0], text: ['Durchtritthemmende Zwischensohle', 'Schutz vor scharfkantigen Arbeitsresten'] }],
    };
    render(<LocalizedGalleryArtwork image={{ src: '/shoe.jpg', alt: 'Schuh', artwork }} />);

    expect(screen.getByTestId('localized-gallery-region')).toHaveClass('is-long-copy');
  });

  test('aligns overlays to the contained raster instead of the letterboxed frame', () => {
    render(<LocalizedGalleryArtwork image={{ src: '/square.jpg', alt: 'Square shoe', artwork: arabicArtwork }} />);
    const wrapper = screen.getByTestId('localized-gallery-artwork');
    const image = screen.getByRole('img', { name: 'Square shoe' });
    Object.defineProperty(wrapper, 'clientWidth', { configurable: true, value: 400 });
    Object.defineProperty(wrapper, 'clientHeight', { configurable: true, value: 300 });
    Object.defineProperty(image, 'naturalWidth', { configurable: true, value: 1000 });
    Object.defineProperty(image, 'naturalHeight', { configurable: true, value: 1000 });
    fireEvent.load(image);
    const surface = screen.getByTestId('localized-gallery-surface');
    expect(surface.style.width).toBe('300px');
    expect(surface.style.height).toBe('300px');
  });
});
