import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Flame, Sparkles, Wind } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

const LEAVE_BEHIND = [
  { id: 'doubt', label: 'Self-doubt', note: 'Released into the midnight air' },
  { id: 'fear', label: 'Fear of failure', note: 'Replaced with quiet courage' },
  { id: 'comparison', label: 'Unnecessary comparisons', note: 'Your pace is your own' },
  { id: 'negativity', label: 'Negative thoughts', note: 'No longer welcome in 2027' },
  {
    id: 'missed',
    label: 'Missed opportunities that cannot be recovered',
    note: 'Forgiven and left in 2026',
  },
];

const CARRY_FORWARD = [
  { id: 'courage', label: 'Courage', note: 'Chosen for 2027' },
  { id: 'confidence', label: 'Confidence', note: 'Earned through every trial' },
  { id: 'gratitude', label: 'Gratitude', note: 'Anchored in your heart' },
  { id: 'learning', label: 'Learning', note: 'Curiosity stays alive' },
  { id: 'kindness', label: 'Kindness', note: 'Given freely, beginning with yourself' },
  { id: 'ambition', label: 'Ambition', note: 'Bright and unafraid' },
];

function ParticleBurst({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 12 });
  return (
    <span className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
      {particles.map((_, idx) => {
        const angle = (Math.PI * 2 * idx) / particles.length;
        const dx = Math.cos(angle) * 46;
        const dy = Math.sin(angle) * 28;
        return (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: dx, y: dy, scale: 0, opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#F5E5BE] shadow-[0_0_8px_#D6AD60]"
          />
        );
      })}
    </span>
  );
}

export default function Reflection() {
  const [released, setReleased] = useState([]);
  const [carried, setCarried] = useState(['courage', 'gratitude']);
  const [burstId, setBurstId] = useState(null);

  const triggerBurst = (id) => {
    setBurstId(id);
    audioEngine.playChime();
    setTimeout(() => {
      setBurstId((prev) => (prev === id ? null : prev));
    }, 800);
  };

  const toggleRelease = (id) => {
    triggerBurst(id);
    setReleased((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCarry = (id) => {
    triggerBurst(id);
    setCarried((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="reflection"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Supplied Reflection & Decorative Ribbon Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/reflection/past-future.jpg"
          alt=""
          loading="lazy"
          className="asset-photo-crop h-full w-full opacity-15"
        />
        <img
          src="/assets/new-year-2027/decorations/paper-ribbon.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute top-10 right-6 h-44 w-44 opacity-30 hidden md:block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #05070D 0%, rgba(5,7,13,0.72) 50%, #05070D 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6AD60]">
            Section Three · Inner Clarity
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            Leave Behind, Carry Forward
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#A7C7E7]/90 sm:text-base">
            Tap any weight from 2026 to release it in golden stardust, and choose the strengths you want to carry into 2027.
          </p>

          {/* Self-Reflection Bridge Banner */}
          <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl border border-[#D6AD60]/25 bg-[#101A32]/50">
            <div className="grid sm:grid-cols-12 items-center">
              <div className="relative h-28 sm:h-24 sm:col-span-4 overflow-hidden">
                <img
                  src="/assets/new-year-2027/reflection/self-reflection.jpg"
                  alt="Quiet self-reflection"
                  loading="lazy"
                  className="asset-photo-crop h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-[#05070D]/80" />
              </div>
              <p className="sm:col-span-8 px-5 py-3 text-left font-serif text-base italic text-[#F5E5BE]/90">
                “Growth begins the moment you honor what shaped you, forgive what held you back, and step lightly into what comes next.”
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Leave Behind Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="card-glass overflow-hidden rounded-3xl"
          >
            {/* Visual Banner */}
            <div className="relative h-36 w-full overflow-hidden">
              <img
                src="/assets/new-year-2027/reflection/leave-behind.jpg"
                alt="Breaking free from what holds you back"
                loading="lazy"
                className="asset-photo-crop h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,7,13,0.15) 0%, rgba(5,7,13,0.95) 100%)',
                }}
              />
            </div>

            <div className="p-6 sm:p-8 pt-2">
              <div className="mb-6 flex items-center justify-between border-b border-[#D6AD60]/15 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#101A32] border border-[#A7C7E7]/30 text-[#A7C7E7]">
                    <Wind className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg tracking-[0.16em] text-[#F5E5BE]">
                      LEAVE BEHIND
                    </h3>
                    <p className="text-xs text-[#A7C7E7]/75">
                      Click to let go before midnight
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#A7C7E7]/25 px-3 py-1 text-xs text-[#A7C7E7]">
                  {released.length}/{LEAVE_BEHIND.length} Released
                </span>
              </div>

              <div className="space-y-3">
                {LEAVE_BEHIND.map((item) => {
                  const isReleased = released.includes(item.id);
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleRelease(item.id)}
                      className={`relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-400 ${
                        isReleased
                          ? 'border-[#D6AD60]/20 bg-[#05070D]/60 opacity-70'
                          : 'border-[#A7C7E7]/20 bg-[#101A32]/45 hover:border-[#D6AD60]/45 hover:bg-[#101A32]/75'
                      }`}
                    >
                      <ParticleBurst active={burstId === item.id} />
                      <div className="pr-4">
                        <p
                          className={`text-sm font-medium sm:text-base transition-all ${
                            isReleased
                              ? 'line-through text-[#A7C7E7]/50'
                              : 'text-white'
                          }`}
                        >
                          {item.label}
                        </p>
                        <AnimatePresence>
                          {isReleased && (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-1 block text-xs italic text-[#D6AD60]"
                            >
                              {item.note}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition-all ${
                          isReleased
                            ? 'border-[#D6AD60]/50 bg-[#D6AD60]/20 text-[#F5E5BE]'
                            : 'border-white/15 text-white/50'
                        }`}
                      >
                        {isReleased ? (
                          <Sparkles className="h-4 w-4" />
                        ) : (
                          <ArrowRight className="h-4 w-4" />
                        )}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Carry Forward Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="card-glass overflow-hidden rounded-3xl border-[#D6AD60]/35"
          >
            {/* Visual Banner */}
            <div className="relative h-36 w-full overflow-hidden">
              <img
                src="/assets/new-year-2027/reflection/carry-forward.jpg"
                alt="Carrying courage and light into 2027"
                loading="lazy"
                className="asset-photo-crop h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,7,13,0.15) 0%, rgba(5,7,13,0.95) 100%)',
                }}
              />
            </div>

            <div className="p-6 sm:p-8 pt-2">
              <div className="mb-6 flex items-center justify-between border-b border-[#D6AD60]/20 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6AD60]/15 border border-[#D6AD60]/50 text-[#D6AD60]">
                    <Flame className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg tracking-[0.16em] text-[#F5E5BE]">
                      CARRY FORWARD
                    </h3>
                    <p className="text-xs text-[#F5E5BE]/70">
                      Click to ignite for 2027
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#D6AD60]/40 bg-[#D6AD60]/10 px-3 py-1 text-xs text-[#F5E5BE]">
                  {carried.length}/{CARRY_FORWARD.length} Ignited
                </span>
              </div>

              <div className="space-y-3">
                {CARRY_FORWARD.map((item) => {
                  const isCarried = carried.includes(item.id);
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleCarry(item.id)}
                      className={`relative flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-400 ${
                        isCarried
                          ? 'border-[#D6AD60]/70 bg-gradient-to-r from-[#D6AD60]/20 to-[#101A32]/70 shadow-[0_0_24px_rgba(214,173,96,0.18)]'
                          : 'border-white/10 bg-[#101A32]/35 hover:border-[#D6AD60]/40'
                      }`}
                    >
                      <ParticleBurst active={burstId === item.id} />
                      <div className="pr-4">
                        <p
                          className={`text-sm font-medium sm:text-base ${
                            isCarried ? 'text-[#F5E5BE]' : 'text-white/85'
                          }`}
                        >
                          {item.label}
                        </p>
                        <span
                          className={`mt-0.5 block text-xs ${
                            isCarried ? 'text-[#D6AD60]' : 'text-[#A7C7E7]/60'
                          }`}
                        >
                          {isCarried ? item.note : 'Tap to carry into 2027'}
                        </span>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                          isCarried
                            ? 'border-[#F5E5BE] bg-[#D6AD60] text-[#05070D]'
                            : 'border-white/20 text-white/40'
                        }`}
                      >
                        {isCarried ? (
                          <Check className="h-4 w-4 stroke-[2.5]" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
