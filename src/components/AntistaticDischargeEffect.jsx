import { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const supportsPointerTracking = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
};

export default function AntistaticDischargeEffect({ enabled }) {
  const effectRef = useRef(null);
  const isActive = enabled && !prefersReducedMotion();

  useEffect(() => {
    if (!isActive) return undefined;

    const effect = effectRef.current;
    const host = effect?.parentElement;
    if (!effect || !host) return undefined;

    let resetTimer = null;

    const positionEffect = (event) => {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return false;

      const x = clamp(event.clientX - bounds.left, 0, bounds.width);
      const y = clamp(event.clientY - bounds.top, 0, bounds.height);
      const xPercent = `${(x / bounds.width) * 100}%`;
      const yPercent = `${(y / bounds.height) * 100}%`;
      effect.style.setProperty('--antistatic-x', xPercent);
      effect.style.setProperty('--antistatic-y', yPercent);
      host.style.setProperty('--antistatic-x', xPercent);
      host.style.setProperty('--antistatic-y', yPercent);
      return true;
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (!positionEffect(event)) return;
      effect.classList.add('is-tracking');
    };

    const handlePointerLeave = () => effect.classList.remove('is-tracking');

    const handlePointerDown = (event) => {
      if (!positionEffect(event)) return;

      effect.classList.remove('is-discharging');
      host.classList.remove('is-antistatic-discharging');
      void effect.offsetWidth;
      effect.classList.add('is-discharging');
      host.classList.add('is-antistatic-discharging');

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        effect.classList.remove('is-discharging');
        host.classList.remove('is-antistatic-discharging');
      }, 980);
    };

    const canTrackPointer = supportsPointerTracking();
    if (canTrackPointer) host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('pointerleave', handlePointerLeave);
    host.addEventListener('pointerdown', handlePointerDown);

    return () => {
      if (canTrackPointer) host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', handlePointerLeave);
      host.removeEventListener('pointerdown', handlePointerDown);
      window.clearTimeout(resetTimer);
      host.classList.remove('is-antistatic-discharging');
      host.style.removeProperty('--antistatic-x');
      host.style.removeProperty('--antistatic-y');
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div ref={effectRef} className="antistatic-discharge-effect" data-testid="antistatic-discharge-effect" aria-hidden="true">
      <span className="antistatic-ambient-field">
        <i className="antistatic-flow antistatic-flow-one" />
        <i className="antistatic-flow antistatic-flow-two" />
        <i className="antistatic-flow antistatic-flow-three" />
        <i className="antistatic-charge antistatic-charge-one" />
        <i className="antistatic-charge antistatic-charge-two" />
        <i className="antistatic-charge antistatic-charge-three" />
        <i className="antistatic-ground-ripple antistatic-ground-ripple-one" />
        <i className="antistatic-ground-ripple antistatic-ground-ripple-two" />
        <span className="antistatic-ground-current-field">
          {Array.from({ length: 8 }, (_, index) => <i key={index} />)}
        </span>
      </span>
      <span className="antistatic-cursor" />
      <span className="antistatic-ring antistatic-ring-one" />
      <span className="antistatic-ring antistatic-ring-two" />
      <span className="antistatic-ground-path" />
      <span className="antistatic-particles">
        {Array.from({ length: 10 }, (_, index) => <i key={index} />)}
      </span>
    </div>
  );
}
