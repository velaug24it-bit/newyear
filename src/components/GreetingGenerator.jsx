import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Link2,
  PenLine,
  RefreshCw,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
} from 'lucide-react';
import {
  GREETING_RECIPIENTS,
  GREETINGS_BY_RECIPIENT,
} from '../data/greetings';
import { audioEngine } from '../utils/audioEngine';
import {
  buildShareUrl,
  renderGreetingCardPng,
  shareCardPackage,
} from '../utils/shareCard';

export default function GreetingGenerator() {
  const [selectedType, setSelectedType] = useState('family');
  const [variantIdx, setVariantIdx] = useState(0);
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shareNote, setShareNote] = useState('');
  const textareaRef = useRef(null);

  const recipientInfo =
    GREETING_RECIPIENTS.find((r) => r.id === selectedType) ||
    GREETING_RECIPIENTS[0];
  const messages = GREETINGS_BY_RECIPIENT[selectedType] || [];
  const baseMessage = messages[variantIdx % messages.length] || '';
  const isCustomActive = customMessage.trim().length > 0;
  const activeMessage = isCustomActive ? customMessage.trim() : baseMessage;

  const formattedGreeting = [
    recipientName.trim() ? `Dear ${recipientName.trim()},` : null,
    activeMessage,
    senderName.trim()
      ? `Warmest wishes for 2027,\n${senderName.trim()}`
      : '— Happy New Year 2027 ✨',
  ]
    .filter(Boolean)
    .join('\n\n');

  const getShareUrl = () =>
    buildShareUrl('greeting', {
      l: recipientInfo.label,
      to: recipientName.trim(),
      m: activeMessage,
      fr: senderName.trim(),
    });

  const showToast = (msg) => {
    setShareNote(msg);
    setTimeout(() => setShareNote(''), 3500);
  };

  const handleSelectRecipient = (id) => {
    setSelectedType(id);
    setVariantIdx(0);
    audioEngine.playChime();
  };

  const handleNextMessage = () => {
    setCustomMessage('');
    setVariantIdx((prev) => (prev + 1) % messages.length);
    audioEngine.playChime();
  };

  const handleEditCurrent = () => {
    setCustomMessage(baseMessage);
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 50);
  };

  const handleDownloadCard = () => {
    audioEngine.playChime({ forceOnUserGesture: true });
    const canvas = renderGreetingCardPng({
      recipientLabel: recipientInfo.label,
      recipientName,
      message: activeMessage,
      senderName,
    });
    const link = document.createElement('a');
    link.download = 'Happy-New-Year-2027-Greeting-Card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  const handleCopyText = async () => {
    try {
      const url = getShareUrl();
      await navigator.clipboard.writeText(
        `${formattedGreeting}\n\nOpen your 2027 Greeting Card:\n${url}`
      );
      setCopiedText(true);
      audioEngine.playChime({ forceOnUserGesture: true });
      setTimeout(() => setCopiedText(false), 2200);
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
      showToast('Direct Greeting Card link copied! Opening it displays this card directly.');
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      showToast('Copy is unavailable in this browser context.');
    }
  };

  const handleShare = async () => {
    const url = getShareUrl();
    const canvas = renderGreetingCardPng({
      recipientLabel: recipientInfo.label,
      recipientName,
      message: activeMessage,
      senderName,
    });

    const result = await shareCardPackage({
      title: 'Happy New Year 2027 — A Personal Card For You',
      text: formattedGreeting,
      url,
      canvas,
      fileName: 'Happy-New-Year-2027-Greeting-Card.png',
    });

    if (result.status === 'shared-with-image') {
      showToast('Shared your 2027 Greeting Card image and direct link.');
    } else if (result.status === 'shared-link') {
      showToast('Shared your direct 2027 Greeting Card link.');
    } else if (result.status === 'copied-fallback') {
      showToast('Copied your greeting message and direct card link to clipboard!');
    } else if (result.status === 'unavailable') {
      showToast('Sharing is unavailable in this browser context.');
    }
  };

  return (
    <section
      id="greetings"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/decorations/star-glow.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute left-10 top-12 h-40 w-40 opacity-30 hidden md:block"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6AD60]">
            Section Seven · Share the Light
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            Wish Someone Special
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#A7C7E7]/90 sm:text-base">
            Choose a curated message or write your own personal note for 2027, then download or share a direct card link.
          </p>
        </motion.div>

        <div className="card-glass rounded-3xl p-6 sm:p-10">
          {/* Recipient Selector */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {GREETING_RECIPIENTS.map((rec) => {
              const active = selectedType === rec.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => handleSelectRecipient(rec.id)}
                  className={`rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#F5E5BE] bg-[#D6AD60]/20 shadow-[0_0_24px_rgba(214,173,96,0.2)]'
                      : 'border-[#D6AD60]/20 bg-[#05070D]/50 hover:border-[#D6AD60]/50'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#F5E5BE]">{rec.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#A7C7E7]/75">{rec.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Optional Personalization */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="greeting-to"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7C7E7]"
              >
                Recipient Name (Optional)
              </label>
              <input
                id="greeting-to"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g., Mom & Dad, Rohan, Ms. Nair"
                maxLength={60}
                className="mt-1.5 w-full rounded-xl border border-[#D6AD60]/20 bg-[#05070D]/75 px-4 py-2.5 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="greeting-from"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7C7E7]"
              >
                Your Name (Optional)
              </label>
              <input
                id="greeting-from"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g., With love, Arjun"
                maxLength={60}
                className="mt-1.5 w-full rounded-xl border border-[#D6AD60]/20 bg-[#05070D]/75 px-4 py-2.5 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none"
              />
            </div>
          </div>

          {/* Custom Self-Typed Greeting Message */}
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="greeting-custom"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7C7E7]"
              >
                Write Your Own Message (Optional — overrides suggested message)
              </label>
              {isCustomActive && (
                <button
                  type="button"
                  onClick={() => setCustomMessage('')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D6AD60] hover:text-[#F5E5BE] transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset to Suggested</span>
                </button>
              )}
            </div>
            <textarea
              ref={textareaRef}
              id="greeting-custom"
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Type your own heartfelt 2027 wishes here, or leave blank to use the suggested message below..."
              maxLength={420}
              className="mt-1.5 w-full rounded-xl border border-[#D6AD60]/20 bg-[#05070D]/75 px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/30 focus:border-[#D6AD60] focus:outline-none resize-none"
            />
          </div>

          {/* Generated Greeting Card Preview */}
          <div
            className="relative mt-7 overflow-hidden rounded-3xl border border-[#D6AD60]/45 p-7 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
            style={{
              background:
                'linear-gradient(155deg, #101A32 0%, #060913 58%, #0E172D 100%)',
            }}
          >
            {/* Subtle Golden Ambient Glow & Laurel Emblem */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #D6AD60, transparent 70%)' }}
              aria-hidden="true"
            />
            <img
              src="/assets/new-year-2027/other/laurel.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="asset-deco-mask pointer-events-none absolute right-5 bottom-4 h-24 w-24 opacity-35"
            />
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D6AD60]/25" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6AD60]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    2027 Greeting Card · {recipientInfo.label}
                    {isCustomActive ? ' · Custom' : ''}
                  </span>
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {!isCustomActive && (
                    <button
                      type="button"
                      onClick={handleEditCurrent}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AD60]/40 bg-[#05070D]/70 px-3.5 py-1.5 text-xs font-medium text-[#F5E5BE] transition-colors hover:border-[#F5E5BE] hover:bg-[#D6AD60]/15"
                    >
                      <PenLine className="h-3 w-3 text-[#D6AD60]" />
                      <span>Edit This</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNextMessage}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AD60]/40 bg-[#05070D]/70 px-3.5 py-1.5 text-xs font-medium text-[#F5E5BE] transition-colors hover:border-[#F5E5BE] hover:bg-[#D6AD60]/15"
                  >
                    <RefreshCw className="h-3 w-3 text-[#D6AD60]" />
                    <span>Another Message</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedType}-${variantIdx}-${isCustomActive ? 'custom' : 'preset'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="whitespace-pre-line font-serif text-xl italic leading-relaxed text-white sm:text-2xl pr-4 sm:pr-16"
                >
                  {formattedGreeting}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center sm:justify-end gap-3">
            <button
              type="button"
              onClick={handleDownloadCard}
              className="btn-gold-primary inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-xs uppercase tracking-[0.16em]"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Downloaded PNG</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download Card</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="btn-gold-outline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <Share2 className="h-4 w-4 text-[#D6AD60]" />
              <span>Share Card</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="btn-gold-outline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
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
              className="btn-gold-outline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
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

            <a
              href={`mailto:?subject=${encodeURIComponent(
                'Happy New Year 2027 ✨'
              )}&body=${encodeURIComponent(
                `${formattedGreeting}\n\nOpen your 2027 Greeting Card:\n${getShareUrl()}`
              )}`}
              className="btn-gold-outline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              <Send className="h-4 w-4 text-[#D6AD60]" />
              <span>Email</span>
            </a>
          </div>

          {shareNote && (
            <p className="mt-4 text-xs text-[#F5E5BE]/90 text-center">{shareNote}</p>
          )}
        </div>
      </div>
    </section>
  );
}
