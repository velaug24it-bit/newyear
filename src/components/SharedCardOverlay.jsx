import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Download,
  Heart,
  Sparkles,
  X,
} from 'lucide-react';
import {
  renderGreetingCardPng,
  renderPromiseCardPng,
} from '../utils/shareCard';

export default function SharedCardOverlay({ sharedCard, onDismiss }) {
  const [saved, setSaved] = useState(false);

  if (!sharedCard) return null;

  const isPromise = sharedCard.kind === 'promise';
  const data = sharedCard.data || {};

  const handleDownload = () => {
    const canvas = isPromise
      ? renderPromiseCardPng({
          name: data.n || '',
          goal: data.g || '',
          promise: data.p || '',
          thankYou: data.t || '',
        })
      : renderGreetingCardPng({
          recipientLabel: data.l || 'Someone Special',
          recipientName: data.to || '',
          message: data.m || '',
          senderName: data.fr || '',
        });

    const link = document.createElement('a');
    link.download = isPromise
      ? 'Shared-2027-Promise-Card.png'
      : 'Shared-2027-Greeting-Card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const handleCreateOwn = () => {
    const targetId = isPromise ? '#promise' : '#greetings';
    onDismiss();
    setTimeout(() => {
      const el = document.querySelector(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isPromise ? 'Shared 2027 Promise Card' : 'Shared 2027 Greeting Card'}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#05070D]/95 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6 backdrop-blur-xl"
    >
      {/* Subtle Golden Ambient Glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(214,173,96,0.28) 0%, rgba(16,26,50,0.6) 45%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-2xl my-auto"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/40 bg-[#101A32]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5E5BE]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6AD60]" />
            <span>
              {isPromise ? 'A Shared 2027 Promise Card' : 'A Personal 2027 Greeting For You'}
            </span>
          </span>

          <button
            type="button"
            onClick={onDismiss}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AD60]/35 bg-[#101A32]/80 text-[#F5E5BE] transition-colors hover:border-[#F5E5BE] hover:text-[#D6AD60]"
            aria-label="Close shared card"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Rendered Card */}
        <div
          className="relative overflow-hidden rounded-3xl border border-[#F5E5BE]/60 p-7 sm:p-10 shadow-[0_0_70px_rgba(214,173,96,0.26)]"
          style={{
            background:
              'linear-gradient(155deg, #101A32 0%, #05070D 58%, #0e1629 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #D6AD60, transparent 70%)' }}
            aria-hidden="true"
          />
          <img
            src="/assets/new-year-2027/other/laurel.jpg"
            alt=""
            aria-hidden="true"
            className="asset-deco-mask pointer-events-none absolute right-5 top-5 h-24 w-24 opacity-45"
          />
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D6AD60]/30" />

          <div className="relative z-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D6AD60]">
              THE NEXT CHAPTER · WELCOME 2027
            </p>

            {isPromise ? (
              <>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-gold-gradient sm:text-4xl">
                  {data.n ? `${data.n}'s 2027 Promise` : 'A 2027 Promise Card'}
                </h2>

                <div className="my-6 h-px bg-gradient-to-r from-[#D6AD60]/60 via-[#F5E5BE]/20 to-transparent" />

                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      One Promise to Myself
                    </span>
                    <p className="mt-1.5 font-serif text-xl italic leading-relaxed text-white sm:text-2xl">
                      “
                      {data.p ||
                        'To meet each day with courage, patience, and quiet faith in who I am becoming.'}
                      ”
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      Biggest 2027 Goal
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5E5BE]/95 sm:text-base">
                      {data.g ||
                        'Grow steadily, learn fearlessly, and turn my clearest vision into reality.'}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      With Gratitude To
                    </span>
                    <p className="mt-1.5 text-sm text-[#A7C7E7] sm:text-base">
                      {data.t || 'Everyone who stood beside me through 2026'}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-gold-gradient sm:text-4xl">
                  Happy New Year 2027
                </h2>
                <p className="mt-1 font-serif text-lg italic text-[#A7C7E7]">
                  {data.to
                    ? `Dear ${data.to},`
                    : `For ${data.l || 'Someone Special'},`}
                </p>

                <div className="my-6 h-px bg-gradient-to-r from-[#D6AD60]/60 via-[#F5E5BE]/20 to-transparent" />

                <p className="whitespace-pre-line font-serif text-xl italic leading-relaxed text-white sm:text-2xl">
                  {data.m}
                </p>

                <p className="mt-6 text-right font-serif text-lg italic text-[#F5E5BE]">
                  {data.fr
                    ? `Warmest wishes, ${data.fr}`
                    : '— Warmest wishes for 2027 ✨'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="btn-gold-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs uppercase tracking-[0.18em]"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved as PNG</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Save Card Image</span>
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCreateOwn}
              className="btn-gold-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <Heart className="h-4 w-4 text-[#D6AD60]" />
              <span>
                {isPromise ? 'Write Your 2027 Promise' : 'Send One Back'}
              </span>
            </button>

            <button
              type="button"
              onClick={onDismiss}
              className="btn-gold-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <span>Explore Website</span>
              <ArrowRight className="h-4 w-4 text-[#D6AD60]" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
