import { useEffect, useRef } from 'react';

const randomBetween = (min, max) => min + Math.random() * (max - min);

export default function HeatResistantEffect({ enabled = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window.ResizeObserver !== 'function') return undefined;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = performance.now();
    let nextBurst = previousTime + 260;
    const particles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const spawnBurst = () => {
      const originX = width * randomBetween(.16, .24);
      const originY = height * randomBetween(.68, .73);
      const count = Math.round(randomBetween(72, 108));

      for (let index = 0; index < count; index += 1) {
        const angle = randomBetween(-1.18, .55);
        const speed = randomBetween(width * .18, width * .72);
        const life = randomBetween(.28, .86);
        particles.push({
          x: originX,
          y: originY,
          previousX: originX,
          previousY: originY,
          velocityX: Math.cos(angle) * speed * randomBetween(.72, 1.2),
          velocityY: Math.sin(angle) * speed,
          gravity: height * randomBetween(.72, 1.35),
          drag: randomBetween(.972, .991),
          life,
          maxLife: life,
          length: randomBetween(1.8, 5.8),
          width: randomBetween(.45, 1.35),
          heat: randomBetween(.68, 1),
        });
      }
    };

    const drawParticle = (particle) => {
      const alpha = Math.max(0, particle.life / particle.maxLife);
      const deltaX = particle.x - particle.previousX;
      const deltaY = particle.y - particle.previousY;
      const magnitude = Math.hypot(deltaX, deltaY) || 1;
      const tail = particle.length * (1 + alpha * 1.8);
      const tailX = particle.x - (deltaX / magnitude) * tail;
      const tailY = particle.y - (deltaY / magnitude) * tail;

      context.beginPath();
      context.moveTo(tailX, tailY);
      context.lineTo(particle.x, particle.y);
      context.strokeStyle = `rgba(207, 48, 5, ${alpha * .88})`;
      context.lineWidth = particle.width * 3.2;
      context.stroke();

      context.beginPath();
      context.moveTo(tailX, tailY);
      context.lineTo(particle.x, particle.y);
      context.strokeStyle = particle.heat > .87
        ? `rgba(255, 250, 205, ${alpha})`
        : `rgba(255, 174, 45, ${alpha * .96})`;
      context.lineWidth = particle.width;
      context.stroke();
    };

    const render = (time) => {
      const elapsed = Math.min((time - previousTime) / 1000, .034);
      previousTime = time;
      context.clearRect(0, 0, width, height);

      if (time >= nextBurst) {
        spawnBurst();
        nextBurst = time + randomBetween(760, 1280);
      }

      context.save();
      context.globalCompositeOperation = 'source-over';
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.previousX = particle.x;
        particle.previousY = particle.y;
        particle.velocityX *= particle.drag;
        particle.velocityY = particle.velocityY * particle.drag + particle.gravity * elapsed;
        particle.x += particle.velocityX * elapsed;
        particle.y += particle.velocityY * elapsed;
        particle.life -= elapsed;

        if (particle.life <= 0 || particle.x < -20 || particle.x > width + 20 || particle.y > height + 20) {
          particles.splice(index, 1);
        } else {
          drawParticle(particle);
        }
      }
      context.restore();
      frame = window.requestAnimationFrame(render);
    };

    const observer = new window.ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    spawnBurst();
    frame = window.requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} className="heat-resistant-effect heat-spark-canvas" data-testid="heat-resistant-effect" aria-hidden="true" />;
}
