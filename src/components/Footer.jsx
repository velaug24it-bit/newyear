import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#D6AD60]/20 bg-[#05070D]/95 pt-12 pb-28 md:pb-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6AD60]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>THE NEXT CHAPTER – WELCOME 2027</span>
          </div>
          <p className="mt-2 font-serif text-base italic text-[#F5E5BE]/85">
            Yesterday made us stronger. Today gives us hope. Tomorrow is ours to create.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs uppercase tracking-[0.18em] text-[#A7C7E7]/75">
          <a href="#memories" className="hover:text-[#D6AD60] transition-colors">
            Memories
          </a>
          <a href="#gratitude" className="hover:text-[#D6AD60] transition-colors">
            Gratitude
          </a>
          <a href="#countdown" className="hover:text-[#D6AD60] transition-colors">
            Countdown
          </a>
          <a href="#promise" className="hover:text-[#D6AD60] transition-colors">
            2027 Promise
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AD60]/35 px-3.5 py-1.5 text-[#F5E5BE] hover:border-[#F5E5BE] hover:text-[#D6AD60] transition-colors"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
