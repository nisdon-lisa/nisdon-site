import { useEffect, useRef } from 'react';
import realisticHammer from '../assets/impact-hammer-delixi-reversed-v5.png';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const supportsImpactMotion = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const hammerMotionStyle = {
  '--hammer-force-x': '91.5%',
  '--hammer-force-y': '91%',
  '--hammer-tracking-angle': '-45deg',
  '--hammer-windup-angle': '-70deg',
  '--hammer-impact-angle': '0deg',
  '--hammer-lift-x': '-38%',
  '--hammer-lift-y': '-175%',
  '--hammer-overflow': 'visible',
};

export default function ImpactHammerEffect({ enabled }) {
  const effectRef = useRef(null);

  useEffect(() => {
    if (!enabled || !supportsImpactMotion()) return undefined;

    const effect = effectRef.current;
    const host = effect?.parentElement;
    if (!effect || !host) return undefined;

    let resetTimer = null;
    let isStriking = false;

    const positionHammer = (event) => {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return false;

      const x = clamp(event.clientX - bounds.left, 0, bounds.width);
      const y = clamp(event.clientY - bounds.top, 0, bounds.height);
      effect.style.setProperty('--impact-x', `${(x / bounds.width) * 100}%`);
      effect.style.setProperty('--impact-y', `${(y / bounds.height) * 100}%`);
      return true;
    };

    const strike = (event) => {
      if (!positionHammer(event)) return;

      isStriking = true;
      effect.classList.remove('is-striking');
      host.classList.remove('is-hammer-impact');
      void effect.offsetWidth;
      effect.classList.add('is-striking');
      host.classList.add('is-hammer-impact');

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        isStriking = false;
        effect.classList.remove('is-striking');
        host.classList.remove('is-hammer-impact');
      }, 1320);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (isStriking || !positionHammer(event)) return;
      effect.classList.add('is-tracking');
    };
    const handlePointerLeave = () => effect.classList.remove('is-tracking');
    const handlePointerDown = (event) => strike(event);

    host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('pointerleave', handlePointerLeave);
    host.addEventListener('pointerdown', handlePointerDown);
    return () => {
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', handlePointerLeave);
      host.removeEventListener('pointerdown', handlePointerDown);
      window.clearTimeout(resetTimer);
      host.classList.remove('is-hammer-impact');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={effectRef} className="impact-hammer-effect" data-testid="impact-hammer-effect" aria-hidden="true" style={hammerMotionStyle}>
      <span className="impact-hammer-anchor">
        <img className="impact-hammer" src={realisticHammer} alt="" draggable="false" />
      </span>
      <span className="impact-flash" />
      <span className="impact-ring impact-ring-one" />
      <span className="impact-ring impact-ring-two" />
      <span className="impact-sparks">
        {Array.from({ length: 8 }, (_, index) => <i key={index} />)}
      </span>
    </div>
  );
}
