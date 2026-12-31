import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Clock,
  Heart,
  Home,
  PenTool,
  Send,
  Sparkles,
} from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'memories', label: 'Story', icon: BookOpen },
  { id: 'countdown', label: '2027', icon: Clock },
  { id: 'wishes', label: 'Wishes', icon: Heart },
  { id: 'promise', label: 'Promise', icon: PenTool },
  { id: 'greetings', label: 'Cards', icon: Send },
  { id: 'celebration', label: 'Finale', icon: Sparkles },
];

export default function MobileAppNav() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#D6AD60]/25 bg-[#05070D]/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_35px_rgba(0,0,0,0.75)]"
    >
      <div className="grid grid-cols-7 px-1 py-1.5">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-[#D6AD60]'
                  : 'text-[#A7C7E7]/70 hover:text-[#F5E5BE]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'bg-[#D6AD60]/20 text-[#F5E5BE] shadow-[0_0_12px_rgba(214,173,96,0.35)]'
                    : ''
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="truncate max-w-full leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
