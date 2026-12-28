import { useEffect, useRef, useState } from 'react';

const technicalTokenPattern = /(\b(?:\d+(?:\.\d+)?\s*)?(?:KV|V|PU|EVA|ESD)\b|OEM\/ODM)/gi;
const exactTechnicalTokenPattern = /^(?:\d+(?:\.\d+)?\s*)?(?:KV|V|PU|EVA|ESD)$|^OEM\/ODM$/i;

function renderLine(line, lineIndex) {
  return (
    <span className="localized-gallery-line" key={`${line}-${lineIndex}`}>
      {line.split(technicalTokenPattern).filter(Boolean).map((part, index) => (
        exactTechnicalTokenPattern.test(part)
          ? <span className="force-ltr" key={`${part}-${index}`}>{part}</span>
          : part
      ))}
    </span>
  );
}

export default function LocalizedGalleryArtwork({ image, className = '', decorative = false, onLoadError, compact = false }) {
  const [failed, setFailed] = useState(false);
  const [naturalSize, setNaturalSize] = useState(null);
  const [surfaceSize, setSurfaceSize] = useState(null);
  const wrapperRef = useRef(null);
  useEffect(() => setFailed(false), [image.src]);
  useEffect(() => {
    if (!naturalSize || !wrapperRef.current) return undefined;
    const updateSurface = () => {
      const width = wrapperRef.current.clientWidth;
      const height = wrapperRef.current.clientHeight;
      if (!width || !height) return;
      const imageRatio = naturalSize.width / naturalSize.height;
      const frameRatio = width / height;
      setSurfaceSize(frameRatio > imageRatio
        ? { width: height * imageRatio, height }
        : { width, height: width / imageRatio });
    };
    updateSurface();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(updateSurface);
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [naturalSize]);
  const artwork = failed ? null : image.artwork;

  return (
    <div
      className={`localized-gallery-artwork${compact ? ' is-compact' : ''}${className ? ` ${className}` : ''}`}
      data-testid="localized-gallery-artwork"
      lang={artwork?.language}
      dir={artwork?.direction}
      ref={wrapperRef}
    >
      <div
        className="localized-gallery-surface"
        data-testid="localized-gallery-surface"
        style={surfaceSize ? { width: `${surfaceSize.width}px`, height: `${surfaceSize.height}px` } : undefined}
      >
        <img
          src={image.src}
          alt={decorative ? '' : image.alt}
          loading={compact ? 'lazy' : undefined}
          onLoad={(event) => setNaturalSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
          onError={(event) => {
            setFailed(true);
            onLoadError?.(event);
          }}
        />
        {artwork?.regions.map((region, index) => {
          const copyLength = region.text.join(' ').length;
          return (
            <span
              aria-hidden="true"
              className={`localized-gallery-region tone-${region.tone} align-${region.align} size-${region.size}${region.maskOnly ? ' is-mask-only' : ''}${copyLength > 58 ? ' is-long-copy' : ''}`}
              data-testid="localized-gallery-region"
              key={`${region.x}-${region.y}-${index}`}
              style={{ left: `${region.x}%`, top: `${region.y}%`, width: `${region.width}%`, height: `${region.height}%` }}
            >
              {region.text.map(renderLine)}
            </span>
          );
        })}
      </div>
    </div>
  );
}
