import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#D6AD60] via-[#F5E5BE] to-[#A7C7E7] shadow-[0_0_12px_rgba(245,229,190,0.8)]"
      />
    </div>
  );
}

export function ShootingStarsLayer({ isMobile = false, reducedMotion = false }) {
  if (reducedMotion) return null;

  const stars = isMobile
    ? [
        { top: '14%', left: '12%', delay: '1.5s', duration: '7s' },
        { top: '48%', left: '62%', delay: '5s', duration: '8.5s' },
      ]
    : [
        { top: '12%', left: '18%', delay: '0.8s', duration: '6.5s' },
        { top: '28%', left: '68%', delay: '3.6s', duration: '7.5s' },
        { top: '55%', left: '35%', delay: '6.2s', duration: '8.2s' },
        { top: '76%', left: '72%', delay: '9.1s', duration: '7.2s' },
      ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {stars.map((star, idx) => (
        <span
          key={idx}
          className="shooting-star"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}

export function CursorGoldenAura({ isMobile = false, reducedMotion = false }) {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    if (isMobile || reducedMotion) return;

    let rafId = null;
    const onMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
        rafId = null;
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion]);

  if (isMobile || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2] transition-opacity duration-500"
      aria-hidden="true"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(214, 173, 96, 0.08), transparent 72%)`,
      }}
    />
  );
}

export function ChapterDivider({ label }) {
  return (
    <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-center px-6 py-2">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-right bg-gradient-to-l from-[#D6AD60]/60 via-[#D6AD60]/20 to-transparent"
      />
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mx-4 flex items-center gap-2 rounded-full border border-[#D6AD60]/30 bg-[#101A32]/70 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F5E5BE]/80 backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60] shadow-[0_0_8px_#D6AD60]" />
        {label && <span>{label}</span>}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-left bg-gradient-to-r from-[#D6AD60]/60 via-[#D6AD60]/20 to-transparent"
      />
    </div>
  );
}
