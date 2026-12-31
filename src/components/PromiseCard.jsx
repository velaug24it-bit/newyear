import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Eye,
  Link2,
  Lock,
  Share2,
  Sparkles,
} from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import {
  buildShareUrl,
  renderPromiseCardPng,
  shareCardPackage,
} from '../utils/shareCard';

export default function PromiseCard() {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [promise, setPromise] = useState('');
  const [thankYou, setThankYou] = useState('');
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shareNote, setShareNote] = useState('');

  const resolvedPromise =
    promise.trim() ||
    'To meet each day with courage, patience, and quiet faith in who I am becoming.';
  const resolvedGoal =
    goal.trim() ||
    'Grow steadily, learn fearlessly, and turn my clearest vision into reality.';
  const resolvedThankYou =
    thankYou.trim() || 'Everyone who stood beside me through 2026';

  const getShareUrl = () =>
    buildShareUrl('promise', {
      n: name.trim(),
      g: resolvedGoal,
      p: resolvedPromise,
      t: resolvedThankYou,
    });

  const cardText = [
    '✨ MY 2027 PROMISE — THE NEXT CHAPTER',
    name.trim() ? `From: ${name.trim()}` : null,
    `Promise to Myself: ${resolvedPromise}`,
    `Biggest 2027 Goal: ${resolvedGoal}`,
    `Gratitude Note: Thank you to ${resolvedThankYou}.`,
    '— Welcome 2027 —',
  ]
    .filter(Boolean)
    .join('\n');

  const showToast = (msg) => {
    setShareNote(msg);
    setTimeout(() => setShareNote(''), 3500);
  };

  const handleDownload = () => {
    audioEngine.playChime({ forceOnUserGesture: true });
    const canvas = renderPromiseCardPng({ name, goal, promise, thankYou });
    const link = document.createElement('a');
    link.download = 'My-2027-Promise-Card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const handleCopyText = async () => {
    try {
      const url = getShareUrl();
      await navigator.clipboard.writeText(`${cardText}\n\nOpen my 2027 Promise Card:\n${url}`);
      setCopiedText(true);
      audioEngine.playChime({ forceOnUserGesture: true });
      setTimeout(() => setCopiedText(false), 2400);
    } catch {
      showToast('Copy is unavailable in this browser context.');
    }
  };

  const handleCopyLink = async () => {
    try {
      const url = getShareUrl();
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      audioEngine.playChime({ forceOnUserGesture: true });
      showToast('Direct Promise Card link copied! Opening it displays your card immediately.');
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      showToast('Copy is unavailable in this browser context.');
    }
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    const canvas = renderPromiseCardPng({ name, goal, promise, thankYou });
    const result = await shareCardPackage({
      title: 'My 2027 Promise Card — The Next Chapter',
      text: cardText,
      url,
      canvas,
      fileName: 'My-2027-Promise-Card.png',
    });

    if (result.status === 'shared-with-image') {
      showToast('Shared your 2027 Promise Card image and direct link.');
    } else if (result.status === 'shared-link') {
      showToast('Shared your direct 2027 Promise Card link.');
    } else if (result.status === 'copied-fallback') {
      showToast('Copied your Promise Card message and direct card link to clipboard!');
    } else if (result.status === 'unavailable') {
      showToast('Sharing is unavailable in this browser context.');
    }
  };

  return (
    <section
      id="promise"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle Golden Dust Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/backgrounds/gold-dust.jpg"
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
            Section Six · Personal Reflection
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            What is one thing you promise yourself in 2027?
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#A7C7E7]/85 sm:text-sm">
            <Lock className="h-3.5 w-3.5 text-[#D6AD60]" />
            <span>
              Your entries remain private in your browser by default and are only encoded when you explicitly choose to share or copy a card link.
            </span>
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Reflection Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPreviewExpanded(true);
              audioEngine.playChime({ forceOnUserGesture: true });
            }}
            className="card-glass lg:col-span-6 rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <label
                htmlFor="promise-name"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E5BE]"
              >
                Your Name <span className="text-[#A7C7E7]/60">(Optional)</span>
              </label>
              <input
                id="promise-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav, Maya, or leave blank"
                maxLength={60}
                className="mt-2 w-full rounded-xl border border-[#D6AD60]/25 bg-[#05070D]/70 px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="promise-goal"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E5BE]"
              >
                Your Biggest Goal for 2027
              </label>
              <input
                id="promise-goal"
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Launch my creative studio, run a half-marathon, master a new skill"
                maxLength={140}
                className="mt-2 w-full rounded-xl border border-[#D6AD60]/25 bg-[#05070D]/70 px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="promise-self"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E5BE]"
              >
                One Promise to Yourself
              </label>
              <textarea
                id="promise-self"
                rows={3}
                value={promise}
                onChange={(e) => setPromise(e.target.value)}
                placeholder="e.g., I promise to stop shrinking my dreams out of fear and celebrate my small steps."
                maxLength={240}
                className="mt-2 w-full rounded-xl border border-[#D6AD60]/25 bg-[#05070D]/70 px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label
                htmlFor="promise-thank"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E5BE]"
              >
                One Person You Want to Thank
              </label>
              <input
                id="promise-thank"
                type="text"
                value={thankYou}
                onChange={(e) => setThankYou(e.target.value)}
                placeholder="e.g., My mother, my best friend, my mentor"
                maxLength={100}
                className="mt-2 w-full rounded-xl border border-[#D6AD60]/25 bg-[#05070D]/70 px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="submit"
                className="btn-gold-primary inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-xs uppercase tracking-[0.18em]"
              >
                <Eye className="h-4 w-4" />
                <span>{previewExpanded ? 'Card Preview Updated' : 'Preview Promise Card'}</span>
              </button>
            </div>
          </form>

          {/* Digital Promise Card Live Preview & Export */}
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`relative overflow-hidden rounded-3xl border transition-all duration-500 p-7 sm:p-9 ${
                previewExpanded
                  ? 'border-[#F5E5BE]/70 shadow-[0_0_50px_rgba(214,173,96,0.25)]'
                  : 'border-[#D6AD60]/40 shadow-2xl'
              }`}
              style={{
                background:
                  'linear-gradient(155deg, #101A32 0%, #060913 58%, #0E172D 100%)',
              }}
            >
              {/* Subtle Golden Glow & Laurel Crest */}
              <div
                className="pointer-events-none absolute -top-20 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
                style={{ background: 'radial-gradient(circle, #D6AD60, transparent 70%)' }}
                aria-hidden="true"
              />
              <img
                src="/assets/new-year-2027/other/laurel.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="asset-deco-mask pointer-events-none absolute right-5 top-5 h-20 w-20 opacity-45"
              />

              {/* Decorative double inner border */}
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D6AD60]/25" />

              <div className="relative z-10">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD60]">
                  <span>THE NEXT CHAPTER · 2027</span>
                  <Sparkles className="h-4 w-4 text-[#F5E5BE]" />
                </div>

                <h3 className="mt-4 font-serif text-3xl font-semibold text-gold-gradient">
                  My 2027 Promise Card
                </h3>
                <p className="mt-1 font-serif text-base italic text-[#A7C7E7]">
                  {name.trim()
                    ? `Dedicated by ${name.trim()}`
                    : 'A private covenant for the year ahead'}
                </p>

                <div className="my-6 h-px bg-gradient-to-r from-[#D6AD60]/60 via-[#F5E5BE]/20 to-transparent" />

                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      One Promise to Myself
                    </span>
                    <p className="mt-1.5 font-serif text-lg italic leading-relaxed text-white">
                      “{resolvedPromise}”
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      Biggest 2027 Goal
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5E5BE]/95">
                      {resolvedGoal}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      With Gratitude To
                    </span>
                    <p className="mt-1.5 text-sm text-[#A7C7E7]">
                      {resolvedThankYou}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 2x2 Download & Share Button Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownload}
                className="btn-gold-primary inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-xs uppercase tracking-[0.16em]"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Saved as PNG</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Card (PNG)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className="btn-gold-outline inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <Share2 className="h-4 w-4 text-[#D6AD60]" />
                <span>Share Card</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="btn-gold-outline inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4 text-[#D6AD60]" />
                    <span>Copy Card Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="btn-gold-outline inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                {copiedText ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D6AD60]" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            {shareNote && (
              <p className="text-xs text-[#F5E5BE]/90 text-center">{shareNote}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
