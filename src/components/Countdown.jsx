import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import ThreeFireworks from './ThreeFireworks';
import ThreeDYear from './ThreeDYear';
import { audioEngine } from '../utils/audioEngine';

function padTwo(num) {
  return String(Math.max(0, num)).padStart(2, '0');
}

export default function Countdown({
  audioEnabled = false,
  isMobile = false,
  reducedMotion = false,
}) {
  const { days, hours, minutes, seconds, isCompleted } = useCountdown();
  const [previewCelebration, setPreviewCelebration] = useState(false);
  const celebratedRef = useRef(false);

  const showCelebration = isCompleted || previewCelebration;

  useEffect(() => {
    if (showCelebration && !celebratedRef.current) {
      celebratedRef.current = true;
      if (audioEnabled) {
        audioEngine.playCelebrationBurst();
      }
    } else if (!showCelebration) {
      celebratedRef.current = false;
    }
  }, [showCelebration, audioEnabled]);

  const timeBlocks = [
    { label: 'Days', value: padTwo(days) },
    { label: 'Hours', value: padTwo(hours) },
    { label: 'Minutes', value: padTwo(minutes) },
    { label: 'Seconds', value: padTwo(seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden py-20 sm:py-24 px-4 sm:px-6"
    >
      {/* Supplied Midnight Blue & Fireworks Backdrop Layers */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/backgrounds/dark-blue.jpg"
          alt=""
          loading="lazy"
          className="asset-photo-crop h-full w-full opacity-30"
        />
        <img
          src="/assets/new-year-2027/backgrounds/gradient-sky.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-25"
        />
        {showCelebration && (
          <img
            src="/assets/new-year-2027/hero/fireworks-bg.jpg"
            alt=""
            className="asset-bg-blend absolute inset-0 h-full w-full opacity-35"
          />
        )}
        <img
          src="/assets/new-year-2027/decorations/glow-ring.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask animate-spin-slow absolute left-1/2 top-1/2 h-[440px] w-[440px] opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background: showCelebration
              ? 'radial-gradient(circle at 50% 45%, rgba(214,173,96,0.2) 0%, rgba(16,26,50,0.62) 45%, rgba(5,7,13,0.95) 85%)'
              : 'radial-gradient(circle at 50% 50%, rgba(16,26,50,0.72) 0%, rgba(5,7,13,0.95) 80%)',
          }}
        />
      </div>

      {/* True Three.js 3D Fireworks & 3D Confetti on Celebration */}
      <ThreeFireworks
        active={showCelebration}
        withConfetti={true}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/35 bg-[#101A32]/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F5E5BE]">
          <Clock className="h-3.5 w-3.5 text-[#D6AD60]" />
          <span>January 1, 2027 · 00:00:00 IST (Asia/Kolkata)</span>
        </span>

        <h2 className="mt-6 font-display text-3xl font-semibold uppercase tracking-[0.14em] text-gold-shimmer sm:text-5xl lg:text-6xl">
          THE FUTURE STARTS NOW.
        </h2>

        <AnimatePresence mode="wait">
          {!showCelebration ? (
            <motion.div
              key="live-clock"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6 }}
              className="mt-12 w-full"
            >
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 max-w-4xl mx-auto">
                {timeBlocks.map((unit) => (
                  <div
                    key={unit.label}
                    className="card-glass card-sheen relative overflow-hidden rounded-3xl px-4 py-7 sm:py-10"
                  >
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5E5BE]/50 to-transparent" />
                    <motion.span
                      key={unit.value}
                      initial={{ y: -10, opacity: 0.35, scale: 0.94 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ duration: 0.32, ease: 'easeOut' }}
                      className="block font-display text-4xl sm:text-6xl md:text-7xl font-semibold tabular-nums text-gold-gradient gold-glow"
                    >
                      {unit.value}
                    </motion.span>
                    <span className="mt-3 block text-xs font-medium uppercase tracking-[0.28em] text-[#A7C7E7]/85">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm text-[#F5E5BE]/75 sm:text-base">
                Every second brings us closer to midnight. Stay to watch the sky ignite when the clock reaches zero.
              </p>

              <button
                type="button"
                onClick={() => {
                  setPreviewCelebration(true);
                  audioEngine.playCelebrationBurst();
                }}
                className="btn-gold-outline mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Eye className="h-3.5 w-3.5 text-[#D6AD60]" />
                <span>Preview Midnight Celebration</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="celebration-state"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="mt-8 flex w-full flex-col items-center"
            >
              <div className="w-full max-w-3xl">
                <ThreeDYear
                  className="h-[220px] sm:h-[280px] w-full"
                  scale={1.12}
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                  celebratory={true}
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#D6AD60]/15 border border-[#D6AD60]/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#F5E5BE]">
                <Sparkles className="h-4 w-4 text-[#D6AD60]" />
                <span>Welcome to 2027</span>
              </div>

              <h3 className="mt-5 font-display text-4xl font-bold uppercase tracking-[0.14em] text-gold-shimmer gold-glow sm:text-6xl">
                HAPPY NEW YEAR 2027!
              </h3>

              <p className="mt-4 max-w-2xl font-serif text-xl italic text-[#F5E5BE]/90 sm:text-2xl">
                The new year has arrived—may 2027 unfold with courage, light, and unforgettable joy.
              </p>

              {!isCompleted && previewCelebration && (
                <button
                  type="button"
                  onClick={() => setPreviewCelebration(false)}
                  className="btn-gold-outline mt-7 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#D6AD60]" />
                  <span>Return to Live IST Countdown</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
