import React, { useEffect, useRef } from 'react';

const COLORS = ['#D6AD60', '#F5E5BE', '#FFFFFF', '#A7C7E7', '#FFD98E'];

export default function FireworksCanvas({
  active = true,
  withConfetti = true,
  isMobile = false,
  reducedMotion = false,
  intensity = 1,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = canvas.offsetWidth * (isMobile ? 1 : 1.25));
    let height = (canvas.height = canvas.offsetHeight * (isMobile ? 1 : 1.25));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * (isMobile ? 1 : 1.25);
      height = canvas.height = canvas.offsetHeight * (isMobile ? 1 : 1.25);
    };
    window.addEventListener('resize', handleResize);

    const rockets = [];
    const sparks = [];
    const confetti = [];

    if (withConfetti) {
      const confettiCount = isMobile ? 35 : 85;
      for (let i = 0; i < confettiCount; i++) {
        confetti.push({
          x: Math.random() * width,
          y: Math.random() * height,
          w: Math.random() * 7 + 4,
          h: Math.random() * 4 + 2,
          vy: Math.random() * 1.3 + 0.6,
          vx: (Math.random() - 0.5) * 0.9,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: Math.random() * 0.55 + 0.35,
        });
      }
    }

    const spawnBurst = (x, y) => {
      const count = (isMobile ? 28 : 56) * intensity;
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = Math.random() * 4.2 + 1.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.011,
          color: Math.random() > 0.35 ? baseColor : '#F5E5BE',
          size: Math.random() * 2.2 + 1.1,
        });
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height,
        vx: (Math.random() - 0.5) * 1.8,
        vy: -(Math.random() * 3.8 + height * 0.011),
        targetY: height * (0.16 + Math.random() * 0.36),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    // Initial celebratory bursts
    spawnBurst(width * 0.3, height * 0.32);
    spawnBurst(width * 0.7, height * 0.28);

    let frame = 0;
    const render = () => {
      frame++;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const spawnEvery = isMobile ? 48 : 28;
      if (frame % spawnEvery === 0) {
        launchRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= 0) {
          spawnBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      if (withConfetti) {
        ctx.globalCompositeOperation = 'source-over';
        for (let i = 0; i < confetti.length; i++) {
          const c = confetti[i];
          c.x += c.vx + Math.sin(frame * 0.02 + i) * 0.25;
          c.y += c.vy;
          c.rot += c.vRot;

          if (c.y > height + 10) {
            c.y = -10;
            c.x = Math.random() * width;
          }

          ctx.save();
          ctx.globalAlpha = c.alpha;
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active, withConfetti, isMobile, reducedMotion, intensity]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full z-0"
      aria-hidden="true"
    />
  );
}
