import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Heart, Mountain, Smile } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    id: 'smile',
    number: 'Chapter I',
    title: 'Moments that made us smile.',
    caption: 'Warm sparklers, unscripted laughter, and quiet victories tucked inside ordinary afternoons.',
    reflection:
      'Even in unpredictable seasons, joy found its way through small gatherings, late-night conversations, and unexpected kindness.',
    image: '/assets/new-year-2027/memories/friendship.jpg',
    icon: Smile,
  },
  {
    id: 'challenges',
    number: 'Chapter II',
    title: 'Challenges that made us stronger.',
    caption: 'Steep climbs through uncertainty that proved we could endure far more than we believed.',
    reflection:
      'Every storm tested our patience, reshaped our resilience, and quietly prepared us for horizons we could not yet see.',
    image: '/assets/new-year-2027/memories/challenge.jpg',
    icon: Mountain,
  },
  {
    id: 'people',
    number: 'Chapter III',
    title: 'People who made the journey special.',
    caption: 'The voices that steadied us, the friends who stayed, and the company that turned hours into memories.',
    reflection:
      'No milestone means as much without the people who walked beside us, shared the table, and kept the light burning.',
    image: '/assets/new-year-2027/memories/family.jpg',
    icon: Heart,
  },
  {
    id: 'lessons',
    number: 'Chapter IV',
    title: 'Lessons that changed our perspective.',
    caption: 'Quiet nights of reflection where hindsight turned setbacks into clarity and wisdom.',
    reflection:
      'We learned what deserves our energy, when to let go with grace, and how to listen more deeply to what truly matters.',
    image: '/assets/new-year-2027/memories/learning.jpg',
    icon: BookOpen,
  },
];

export default function Memories({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.memory-header',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.memory-header',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('.memory-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 48, opacity: 0, filter: 'blur(4px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );

        const mediaWrap = card.querySelector('.memory-media-wrap');
        if (mediaWrap) {
          gsap.fromTo(
            mediaWrap,
            { clipPath: 'inset(8% 4% 8% 4% round 16px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        const img = card.querySelector('.memory-img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.22 },
            {
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle Golden Particle Texture Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/backgrounds/particles.jpg"
          alt=""
          loading="lazy"
          className="asset-bg-blend absolute inset-0 h-full w-full opacity-20"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading & Story Intro */}
        <div className="memory-header text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6AD60]">
            Section One · The Year We Lived
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            EVERY YEAR LEAVES A STORY.
          </h2>
          <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#F5E5BE]/90 sm:text-2xl">
            “Not every moment was perfect. Not every plan worked out. But every experience taught us something valuable.”
          </p>

          {/* Interactive Chapter Quick-Jump Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {CHAPTERS.map((chap, index) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  setActiveChapter(index);
                  const el = document.getElementById(`chapter-${chap.id}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider transition-all ${
                  activeChapter === index
                    ? 'bg-[#D6AD60] text-[#05070D] shadow-[0_0_20px_rgba(214,173,96,0.4)]'
                    : 'border border-[#D6AD60]/30 bg-[#101A32]/50 text-[#F5E5BE]/80 hover:border-[#F5E5BE]'
                }`}
              >
                {chap.number}
              </button>
            ))}
          </div>
        </div>

        {/* Four Animated Visual Chapters */}
        <div className="space-y-14 sm:space-y-20">
          {CHAPTERS.map((chapter, idx) => {
            const Icon = chapter.icon;
            const reversed = idx % 2 === 1;

            return (
              <article
                id={`chapter-${chapter.id}`}
                key={chapter.id}
                onMouseEnter={() => setActiveChapter(idx)}
                className="memory-card card-glass card-sheen overflow-hidden rounded-3xl"
              >
                <div
                  className={`grid items-center lg:grid-cols-12 ${
                    reversed ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Cinematic Photograph */}
                  <div className="memory-media-wrap relative lg:col-span-7 h-64 sm:h-80 lg:h-[400px] overflow-hidden">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      loading="lazy"
                      className="memory-img asset-photo-crop h-full w-full transition-transform duration-700"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(5,7,13,0.18) 0%, rgba(5,7,13,0.72) 100%)',
                      }}
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/45 bg-[#05070D]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5E5BE] backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5 text-[#D6AD60]" />
                      <span>{chapter.number} · 2026</span>
                    </div>
                  </div>

                  {/* Narrative Content */}
                  <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12">
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                      {chapter.number}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5E5BE] sm:text-3xl leading-snug">
                      {chapter.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                      {chapter.caption}
                    </p>
                    <div className="my-5 h-px w-16 bg-[#D6AD60]/50" />
                    <p className="text-xs leading-relaxed text-[#A7C7E7]/85 sm:text-sm italic">
                      {chapter.reflection}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2026 Achievement Summary Strip */}
        <div className="memory-card card-glass mt-14 overflow-hidden rounded-3xl">
          <div className="grid items-center md:grid-cols-12">
            <div className="relative h-48 md:h-full md:col-span-4 overflow-hidden">
              <img
                src="/assets/new-year-2027/memories/achievement.jpg"
                alt="Every milestone achieved in 2026"
                loading="lazy"
                className="asset-photo-crop h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-[#05070D]/80" />
            </div>
            <div className="p-6 sm:p-8 md:col-span-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D6AD60]">
                <Award className="h-4 w-4" />
                <span>2026 Retrospective</span>
              </div>
              <p className="mt-2 font-serif text-xl italic text-[#F5E5BE] sm:text-2xl">
                Every milestone you reached—seen or unseen—proved your quiet strength and prepared the ground for 2027.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
