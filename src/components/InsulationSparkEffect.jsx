import { useEffect, useRef } from 'react';

const MAX_SPARK_PARTICLES = 70;

const randomBetween = (min, max, random) => min + ((max - min) * random());

const createSparkBurst = ({ x, y }, random) => {
  const particles = [];

  for (let index = 0; index < 2; index += 1) {
    const direction = randomBetween(0, Math.PI * 2, random);
    const length = randomBetween(22, 54, random);
    particles.push({
      kind: 'arc',
      x,
      y,
      angle: direction,
      length,
      seed: randomBetween(-10, 10, random),
      age: 0,
      life: randomBetween(180, 300, random),
    });
  }

  for (let index = 0; index < 5; index += 1) {
    const direction = randomBetween(0, Math.PI * 2, random);
    const speed = randomBetween(0.7, 2.2, random);
    particles.push({
      kind: 'spark',
      x,
      y,
      vx: Math.cos(direction) * speed,
      vy: Math.sin(direction) * speed,
      age: 0,
      life: randomBetween(220, 420, random),
      color: random() < 0.15 ? '#ff7a1a' : '#baf4ff',
    });
  }

  particles.push({ kind: 'glow', x, y, age: 0, life: 220 });
  return particles;
};

export const appendSparkBurst = (particles, origin, random = Math.random) => (
  [...particles, ...createSparkBurst(origin, random)].slice(-MAX_SPARK_PARTICLES)
);

const supportsSparkInteraction = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
};

const drawArc = (context, particle, alpha) => {
  const endX = particle.x + (Math.cos(particle.angle) * particle.length);
  const endY = particle.y + (Math.sin(particle.angle) * particle.length);
  const segments = 5;

  context.beginPath();
  context.moveTo(particle.x, particle.y);
  for (let index = 1; index <= segments; index += 1) {
    const progress = index / segments;
    const jitter = index === segments ? 0 : Math.sin((index * 3.7) + particle.seed) * 5;
    const perpendicularX = -Math.sin(particle.angle) * jitter;
    const perpendicularY = Math.cos(particle.angle) * jitter;
    context.lineTo(
      particle.x + ((endX - particle.x) * progress) + perpendicularX,
      particle.y + ((endY - particle.y) * progress) + perpendicularY,
    );
  }
  context.globalAlpha = alpha * 0.9;
  context.strokeStyle = '#d8fbff';
  context.lineWidth = 1.4;
  context.shadowColor = '#4dd8ff';
  context.shadowBlur = 12;
  context.stroke();
}

const drawSpark = (context, particle, alpha) => {
  const tailX = particle.x - (particle.vx * 5);
  const tailY = particle.y - (particle.vy * 5);
  context.beginPath();
  context.moveTo(tailX, tailY);
  context.lineTo(particle.x, particle.y);
  context.globalAlpha = alpha;
  context.strokeStyle = particle.color;
  context.lineWidth = particle.color === '#ff7a1a' ? 1.8 : 1.2;
  context.shadowColor = particle.color;
  context.shadowBlur = 8;
  context.stroke();
};

const drawGlow = (context, particle, alpha) => {
  const gradient = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, 30);
  gradient.addColorStop(0, `rgba(184, 246, 255, ${0.24 * alpha})`);
  gradient.addColorStop(1, 'rgba(77, 216, 255, 0)');
  context.beginPath();
  context.arc(particle.x, particle.y, 30, 0, Math.PI * 2);
  context.globalAlpha = 1;
  context.fillStyle = gradient;
  context.fill();
};

export default function InsulationSparkEffect({ enabled }) {
  const canvasRef = useRef(null);
  const isActive = enabled && supportsSparkInteraction();

  useEffect(() => {
    if (!isActive) return undefined;

    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext?.('2d');
    if (!canvas || !host || !context) return undefined;

    let particles = [];
    let animationFrame = null;
    let lastFrameTime = null;
    let lastPoint = null;

    const syncCanvasSize = () => {
      const bounds = host.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * pixelRatio));
      canvas.height = Math.max(1, Math.round(bounds.height * pixelRatio));
      canvas.style.width = `${bounds.width}px`;
      canvas.style.height = `${bounds.height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const animate = (timestamp) => {
      const delta = Math.min(lastFrameTime === null ? 16 : timestamp - lastFrameTime, 34);
      lastFrameTime = timestamp;
      const bounds = host.getBoundingClientRect();
      context.clearRect(0, 0, bounds.width, bounds.height);
      context.save();
      context.lineCap = 'round';

      particles = particles.filter((particle) => {
        particle.age += delta;
        const alpha = Math.max(0, 1 - (particle.age / particle.life));
        if (alpha <= 0) return false;

        if (particle.kind === 'arc') drawArc(context, particle, alpha);
        if (particle.kind === 'spark') {
          particle.x += particle.vx * (delta / 16);
          particle.y += particle.vy * (delta / 16);
          particle.vy += 0.035 * (delta / 16);
          drawSpark(context, particle, alpha);
        }
        if (particle.kind === 'glow') drawGlow(context, particle, alpha);
        return true;
      });

      context.restore();
      if (particles.length > 0) {
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        animationFrame = null;
        lastFrameTime = null;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (lastPoint && Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) < 4) return;
      lastPoint = point;
      particles = appendSparkBurst(particles, point);
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(animate);
    };

    syncCanvasSize();
    host.addEventListener('pointermove', handlePointerMove);
    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(syncCanvasSize) : null;
    resizeObserver?.observe(host);
    if (!resizeObserver) window.addEventListener('resize', syncCanvasSize);

    return () => {
      host.removeEventListener('pointermove', handlePointerMove);
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener('resize', syncCanvasSize);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [isActive]);

  if (!isActive) return null;
  return <canvas ref={canvasRef} className="insulation-spark-canvas" data-testid="insulation-spark-canvas" aria-hidden="true" />;
}
