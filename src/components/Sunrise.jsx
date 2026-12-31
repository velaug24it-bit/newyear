import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sunrise as SunriseIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Sunrise({ reducedMotion = false }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sunrise-sun',
        { y: 120, scale: 0.78, opacity: 0.5 },
        {
          y: -18,
          scale: 1.08,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'center center',
            scrub: 1.1,
          },
        }
      );

      gsap.fromTo(
        '.sunrise-horizon-glow',
        { opacity: 0.25, scaleY: 0.7 },
        {
          opacity: 0.9,
          scaleY: 1.15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        '.sunrise-copy',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.sunrise-copy',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="sunrise"
      ref={sectionRef}
      className="relative flex min-h-[85dvh] sm:min-h-[92vh] items-center justify-center overflow-hidden py-24 sm:py-28 px-4 sm:px-6"
    >
      {/* Layered Golden Sunrise Visuals + Supplied Sunrise & Mountains Assets */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #05070D 0%, #101A32 45%, #2b1f14 82%, #05070D 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src="/assets/new-year-2027/hero/sunrise.jpg"
          alt=""
          loading="lazy"
          className="asset-photo-crop absolute inset-0 h-full w-full opacity-35"
        />
        <img
          src="/assets/new-year-2027/backgrounds/mountains.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-x-0 bottom-0 h-64 w-full opacity-30"
        />

        {/* Horizon Radiant Halo */}
        <div
          className="sunrise-horizon-glow absolute bottom-[12%] left-1/2 h-80 w-[1200px] -translate-x-1/2 rounded-full blur-[100px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(245,229,190,0.48) 0%, rgba(214,173,96,0.34) 40%, transparent 75%)',
          }}
        />

        {/* Rising Sun Sphere */}
        <div
          className="sunrise-sun absolute bottom-[18%] left-1/2 h-52 w-52 -translate-x-1/2 rounded-full sm:h-72 sm:w-72"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F5E5BE 38%, #D6AD60 72%, rgba(214,173,96,0) 100%)',
            boxShadow:
              '0 0 90px rgba(245, 229, 190, 0.55), 0 0 180px rgba(214, 173, 96, 0.35)',
          }}
        />

        {/* Volumetric Light Rays */}
        <div
          className="absolute bottom-[18%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 opacity-30 blur-2xl"
          style={{
            background:
              'conic-gradient(from 230deg at 50% 100%, transparent 0deg, rgba(245,229,190,0.4) 22deg, transparent 45deg, rgba(214,173,96,0.35) 70deg, transparent 98deg)',
          }}
        />

        {/* Layered Horizon Mountain Ridges */}
        <svg
          className="absolute bottom-0 left-0 right-0 h-52 w-full"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
        >
          <path
            d="M0,185 Q240,120 480,165 T980,145 T1440,175 L1440,260 L0,260 Z"
            fill="#101A32"
            fillOpacity="0.82"
          />
          <path
            d="M0,210 Q320,160 660,200 T1240,180 L1440,205 L1440,260 L0,260 Z"
            fill="#05070D"
          />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.28) 45%, rgba(5,7,13,0.92) 100%)',
          }}
        />
      </div>

      {/* Narrative Content */}
      <div className="sunrise-copy relative z-10 mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F5E5BE]/40 bg-[#05070D]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-[#F5E5BE] backdrop-blur-md">
          <SunriseIcon className="h-4 w-4 text-[#D6AD60]" />
          <span>Section Eight · A New Sunrise</span>
        </span>

        <h2 className="mt-7 font-display text-3xl font-semibold uppercase leading-tight tracking-[0.1em] text-gold-shimmer gold-glow sm:text-5xl lg:text-6xl">
          YOU DON&apos;T NEED A PERFECT PLAN.
          <span className="mt-2 block text-[#F5E5BE]">
            YOU JUST NEED THE COURAGE TO BEGIN.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#D6AD60]/25 bg-[#05070D]/65 px-6 py-6 font-serif text-xl italic leading-relaxed text-[#F5E5BE] backdrop-blur-md sm:text-2xl">
          “Make this year count. Learn something new. Be kinder. Take the chance. Believe in yourself.”
        </p>
      </div>
    </section>
  );
}
