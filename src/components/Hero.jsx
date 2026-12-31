import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Compass, Sparkles } from 'lucide-react';
import ThreeDYear from './ThreeDYear';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({
  isMobile = false,
  reducedMotion = false,
  onEnterNewYear,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-eyebrow',
        { y: 20, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9 }
      )
        .fromTo(
          '.hero-title',
          { y: 40, opacity: 0, letterSpacing: '0.28em', filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            letterSpacing: '0.14em',
            filter: 'blur(0px)',
            duration: 1.2,
          },
          '-=0.5'
        )
        .fromTo(
          '.hero-subtitle',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.14 },
          '-=0.65'
        )
        .fromTo(
          '.hero-3d-wrap',
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.25 },
          '-=0.7'
        )
        .fromTo(
          '.hero-actions',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          '-=0.7'
        );

      // Cinematic scroll-linked depth fade on Hero backdrop
      gsap.to('.hero-backdrop-parallax', {
        y: 80,
        scale: 1.08,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden pt-20 pb-20 sm:pt-24 sm:pb-16 px-4 sm:px-6"
    >
      {/* Layered Midnight Sky & Supplied Hero Asset Atmosphere */}
      <div className="hero-backdrop-parallax pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Starry Midnight Sky Backdrop */}
        <img
          src="/assets/new-year-2027/hero/starry-sky.jpg"
          alt=""
          className="asset-photo-crop absolute inset-0 h-full w-full opacity-35"
        />
        <img
          src="/assets/new-year-2027/hero/night-sky.jpg"
          alt=""
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-30"
        />
        <img
          src="/assets/new-year-2027/backgrounds/clouds.jpg"
          alt=""
          className="asset-bg-blend absolute inset-x-0 top-0 h-2/3 w-full opacity-25"
        />
        <img
          src="/assets/new-year-2027/backgrounds/gold-wave.jpg"
          alt=""
          className="asset-bg-blend absolute inset-x-0 bottom-10 h-64 w-full opacity-35"
        />

        {/* Decorative Masked String Lights, Star Glow & Light Trails */}
        <img
          src="/assets/new-year-2027/decorations/string-lights.jpg"
          alt=""
          className="asset-deco-mask absolute -top-6 left-1/2 h-44 w-full max-w-4xl -translate-x-1/2 opacity-40"
        />
        <img
          src="/assets/new-year-2027/decorations/star-glow.jpg"
          alt=""
          className="asset-deco-mask absolute top-24 right-[8%] h-40 w-40 opacity-50 hidden md:block"
        />
        <img
          src="/assets/new-year-2027/decorations/light-trail.jpg"
          alt=""
          className="asset-deco-mask absolute bottom-24 left-[5%] h-44 w-64 opacity-40 hidden md:block"
        />

        {/* Soft Golden Ambient Radial Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(214,173,96,0.16) 0%, rgba(16,26,50,0.58) 45%, rgba(5,7,13,0.96) 85%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <div className="hero-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/40 bg-[#101A32]/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.3em] text-[#F5E5BE] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#D6AD60]" />
          <span>GOODBYE 2026. HELLO 2027.</span>
        </div>

        <h1 className="hero-title font-display text-3xl font-semibold uppercase tracking-[0.12em] text-gold-shimmer gold-glow sm:text-6xl sm:tracking-[0.14em] lg:text-7xl">
          THE NEXT CHAPTER
        </h1>

        <p className="hero-subtitle mt-3 sm:mt-4 max-w-2xl font-serif text-lg italic text-[#F5E5BE]/90 sm:text-2xl">
          Every ending is simply a new beginning.
        </p>

        {/* Three.js 3D Golden 2027 Sculpture framed with decorative glow-ring */}
        <div className="hero-3d-wrap relative my-1 sm:my-2 w-full max-w-3xl">
          <img
            src="/assets/new-year-2027/decorations/glow-ring.jpg"
            alt=""
            aria-hidden="true"
            className="asset-deco-mask pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-80 sm:w-80"
          />
          <ThreeDYear
            className="relative z-10 h-[185px] sm:h-[290px] md:h-[340px] w-full"
            scale={1.08}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </div>

        <p className="hero-subtitle mb-8 max-w-2xl text-sm leading-relaxed text-[#A7C7E7]/95 sm:text-base">
          “Yesterday made us stronger. Today gives us hope. Tomorrow is ours to create.”
        </p>

        <div className="hero-actions flex flex-col items-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              if (onEnterNewYear) onEnterNewYear();
              scrollToSection('#countdown');
            }}
            className="btn-gold-primary inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs uppercase tracking-[0.2em]"
          >
            <Sparkles className="h-4 w-4" />
            <span>ENTER THE NEW YEAR</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#memories')}
            className="btn-gold-outline inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <Compass className="h-4 w-4 text-[#D6AD60]" />
            <span>EXPLORE THE JOURNEY</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('#memories')}
          aria-label="Scroll to The Year We Lived"
          className="mt-10 flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-[#F5E5BE]/60 transition-colors hover:text-[#D6AD60]"
        >
          <span>Begin the Story</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#D6AD60]" />
        </button>
      </div>
    </section>
  );
}
