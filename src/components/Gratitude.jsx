import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Compass,
  GraduationCap,
  HeartHandshake,
  Home,
  Sparkles,
} from 'lucide-react';

const GRATITUDE_CARDS = [
  {
    title: 'Family',
    icon: Home,
    image: '/assets/new-year-2027/memories/family.jpg',
    description:
      'For steady love, quiet sacrifices, and a warm place to return to when the world felt loud.',
    delay: 0,
  },
  {
    title: 'Friends',
    icon: HeartHandshake,
    image: '/assets/new-year-2027/gratitude/support.jpg',
    description:
      'For late-night honesty, shared laughter, and showing up without needing to be asked.',
    delay: 0.1,
  },
  {
    title: 'Teachers & Mentors',
    icon: GraduationCap,
    image: '/assets/new-year-2027/gratitude/mentor.jpg',
    description:
      'For patience, wisdom, and believing in who we were becoming before we saw it ourselves.',
    delay: 0.2,
  },
  {
    title: 'Opportunities',
    icon: Compass,
    image: '/assets/new-year-2027/gratitude/opportunity.jpg',
    description:
      'For every open door, second chance, and leap of trust that allowed us to try.',
    delay: 0.3,
  },
  {
    title: 'Experiences',
    icon: Sparkles,
    image: '/assets/new-year-2027/gratitude/gratitude.jpg',
    description:
      'For sunsets, detours, and lessons that deepened our empathy and widened our view.',
    delay: 0.4,
  },
  {
    title: 'Small Victories',
    icon: Award,
    image: '/assets/new-year-2027/gratitude/victory.jpg',
    description:
      'For showing up on hard mornings, keeping promises, and every quiet step forward.',
    delay: 0.5,
  },
];

export default function Gratitude({ reducedMotion = false }) {
  return (
    <section
      id="gratitude"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Atmospheric Golden Lantern & Particle Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/new-year-2027/gratitude/gratitude.jpg"
          alt=""
          loading="lazy"
          className="asset-photo-crop h-full w-full opacity-20"
        />
        <img
          src="/assets/new-year-2027/decorations/lantern.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute top-16 left-8 h-48 w-36 opacity-35 hidden lg:block"
        />
        <img
          src="/assets/new-year-2027/decorations/lantern.jpg"
          alt=""
          loading="lazy"
          className="asset-deco-mask absolute bottom-16 right-8 h-48 w-36 opacity-35 hidden lg:block"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #05070D 0%, rgba(16,26,50,0.68) 50%, #05070D 100%)',
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #D6AD60, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#D6AD60]">
            Section Two · Gratitude
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold uppercase tracking-wide text-gold-gradient sm:text-5xl">
            BEFORE WE MOVE FORWARD, LET&apos;S BE GRATEFUL.
          </h2>
          <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#F5E5BE]/95 sm:text-2xl">
            “To everyone who stood beside us, encouraged us, believed in us and helped us grow – thank you.”
          </p>
        </motion.div>

        {/* Floating Animated Golden Cards with Curated Imagery */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GRATITUDE_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: card.delay * 0.6 }}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: [0, index % 2 === 0 ? -7 : 7, 0],
                        transition: {
                          duration: 5 + (index % 3),
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }
                }
                className="card-glass card-glass-hover card-sheen group relative overflow-hidden rounded-3xl flex flex-col"
              >
                {/* Photographic Header */}
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="asset-photo-crop h-full w-full transition-transform duration-700 group-hover:scale-[1.2]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(5,7,13,0.12) 0%, rgba(5,7,13,0.92) 100%)',
                    }}
                  />
                  <div className="absolute bottom-3 left-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D6AD60]/50 bg-[#05070D]/80 text-[#D6AD60] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#F5E5BE]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#F5E5BE]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A7C7E7]/90">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#D6AD60]/85">
                    <span className="h-px w-6 bg-[#D6AD60]/50 transition-all duration-300 group-hover:w-10" />
                    <span>Thank You</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
