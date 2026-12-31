import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Feather,
  HeartPulse,
  Home,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import { WISH_CATEGORIES } from '../data/wishes';
import { audioEngine } from '../utils/audioEngine';

const ICON_MAP = {
  Sun,
  HeartPulse,
  Trophy,
  Compass,
  Home,
  Users,
  Feather,
  Sparkles,
};

export default function Wishes() {
  const [selectedWishes, setSelectedWishes] = useState(['happiness', 'peace']);

  const toggleWish = (id) => {
    audioEngine.playChime();
    setSelectedWishes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="wishes" className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/backgrounds/bokeh.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend h-full w-full opacity-15"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6AD60]">
            Section Five · Intentions
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            WHAT DO YOU WISH FOR THIS YEAR?
          </h2>
          <p className="mt-4 text-sm text-[#A7C7E7]/90 sm:text-base">
            Select the blessings and intentions you want to welcome into 2027.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WISH_CATEGORIES.map((wish, idx) => {
            const Icon = ICON_MAP[wish.icon] || Sparkles;
            const isSelected = selectedWishes.includes(wish.id);

            return (
              <motion.button
                key={wish.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleWish(wish.id)}
                className={`card-sheen group relative flex flex-col justify-between overflow-hidden rounded-3xl border text-left transition-all duration-400 ${
                  isSelected
                    ? 'border-[#F5E5BE]/70 bg-gradient-to-br from-[#D6AD60]/20 via-[#101A32]/85 to-[#05070D] shadow-[0_0_32px_rgba(214,173,96,0.2)]'
                    : 'card-glass border-[#D6AD60]/20 hover:border-[#D6AD60]/60'
                }`}
              >
                {/* Wish Visual Header */}
                <div className="relative h-32 w-full overflow-hidden">
                  <img
                    src={wish.image}
                    alt={wish.title}
                    loading="lazy"
                    className="asset-photo-crop h-full w-full transition-transform duration-700 group-hover:scale-[1.22]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(5,7,13,0.15) 0%, rgba(5,7,13,0.92) 100%)',
                    }}
                  />

                  <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                        isSelected
                          ? 'border-[#F5E5BE] bg-[#D6AD60] text-[#05070D]'
                          : 'border-[#D6AD60]/45 bg-[#05070D]/75 text-[#D6AD60] group-hover:bg-[#D6AD60]/25'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#05070D]/80 border border-[#D6AD60]/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#F5E5BE] backdrop-blur-md">
                        <CheckCircle2 className="h-3 w-3 text-[#D6AD60]" />
                        Chosen
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#F5E5BE]">
                      {wish.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#D6AD60]/85">
                      {wish.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7C7E7]/90">
                      {wish.message}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#D6AD60]/15 pt-3 text-xs italic text-[#F5E5BE]/75">
                    {wish.blessing}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Summary Strip */}
        <div className="mt-10 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#D6AD60]/25 bg-[#101A32]/60 px-5 py-2.5 text-xs text-[#F5E5BE]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6AD60]" />
            <span>
              {selectedWishes.length > 0
                ? `Your 2027 wishes: ${selectedWishes
                    .map((id) => WISH_CATEGORIES.find((w) => w.id === id)?.title)
                    .filter(Boolean)
                    .join(' · ')}`
                : 'Select one or more cards above to seal your 2027 wishes.'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
