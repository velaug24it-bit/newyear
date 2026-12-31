import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Music, Sparkles } from 'lucide-react';
import ThreeFireworks from './ThreeFireworks';
import ThreeDYear from './ThreeDYear';
import { audioEngine } from '../utils/audioEngine';

export default function Celebration({
  isMobile = false,
  reducedMotion = false,
  audioEnabled = false,
  onEnableAudio,
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerToastBurst = async () => {
    if (!audioEnabled && onEnableAudio) {
      await onEnableAudio();
    }
    audioEngine.playCelebrationBurst({ forceOnUserGesture: true });
  };

  return (
    <section
      id="celebration"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden py-20 pb-28 sm:py-24 px-4 sm:px-6"
    >
      {/* Supplied City Fireworks, Bokeh & Gold Dust Atmospheric Layers */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/hero/city-fireworks.jpg"
          alt=""
          loading="lazy"
          className="asset-photo-crop absolute inset-0 h-full w-full opacity-35"
        />
        <img
          src="/assets/new-year-2027/hero/fireworks-bg.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-30"
        />
        <img
          src="/assets/new-year-2027/backgrounds/bokeh.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-25"
        />
        <img
          src="/assets/new-year-2027/backgrounds/gold-dust.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-20"
        />
        <img
          src="/assets/new-year-2027/decorations/confetti.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute top-14 left-10 h-44 w-44 opacity-45 hidden md:block"
        />
        <img
          src="/assets/new-year-2027/decorations/confetti.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute top-20 right-10 h-44 w-44 opacity-45 hidden md:block"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(214,173,96,0.16) 0%, rgba(16,26,50,0.6) 45%, rgba(5,7,13,0.95) 85%)',
          }}
        />
      </div>

      {/* Real Three.js 3D Fireworks + 3D Confetti */}
      <ThreeFireworks
        active={true}
        withConfetti={true}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Laurel Wreath Decorative Accent */}
        <div className="relative mb-2 flex items-center justify-center">
          <img
            src="/assets/new-year-2027/other/laurel.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="asset-deco-mask pointer-events-none absolute h-28 w-28 opacity-55"
          />
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/45 bg-[#101A32]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-[#F5E5BE]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D6AD60]" />
            <span>Final Celebration</span>
          </motion.span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-4 font-display text-4xl font-bold uppercase tracking-[0.14em] text-gold-shimmer gold-glow sm:text-6xl lg:text-7xl"
        >
          HAPPY NEW YEAR 2027
        </motion.h2>

        {/* 3D Golden 2027 Celebration Sculpture */}
        <div className="relative my-2 w-full max-w-3xl">
          <img
            src="/assets/new-year-2027/decorations/glow-ring.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="asset-deco-mask pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 opacity-35"
          />
          <ThreeDYear
            className="relative z-10 h-[220px] sm:h-[290px] w-full"
            scale={1.12}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            celebratory={true}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="max-w-2xl font-serif text-xl italic leading-relaxed text-[#F5E5BE]/95 sm:text-2xl"
        >
          “May your days be filled with meaningful moments, your efforts lead to growth, and your dreams find their way into reality.”
        </motion.p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={triggerToastBurst}
            className="btn-gold-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.2em]"
          >
            <Music className="h-4 w-4" />
            <span>
              {audioEnabled ? 'Sound Celebration Chime' : 'Enable Music & Celebrate'}
            </span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-gold-outline inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <ArrowUp className="h-4 w-4 text-[#D6AD60]" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </section>
  );
}
