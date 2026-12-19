import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface TopNavProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Our Work', target: 'work' },
  { label: 'Services', target: 'services' },
  { label: 'Calendar', target: 'calendar' },
];

export function TopNav({ onNavigate, onOpenAdmin }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#736656]/15 bg-[#FAF7F2]/88 py-2.5 backdrop-blur-xl shadow-[0_6px_24px_-16px_rgba(35,32,27,0.2)]'
          : 'bg-gradient-to-b from-[#23201B]/55 to-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className={`font-serif text-lg font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors sm:text-xl ${
            scrolled ? 'text-[#23201B]' : 'text-[#FFFDF9]'
          }`}
        >
          {SITE_CONFIG.business.shortName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors ${
            scrolled ? 'text-[#635A4F]' : 'text-[#FFFDF9]/90'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.target);
              }}
              className={`relative whitespace-nowrap shrink-0 py-1 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                scrolled
                  ? 'hover:text-[#23201B] after:bg-[#4F5B4B]'
                  : 'hover:text-white after:bg-[#FFFDF9]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + clear Admin Panel access */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Open Admin Panel"
            className={`glass-btn inline-flex min-h-[42px] md:min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium transition-colors sm:px-3.5 ${
              scrolled
                ? 'border-[#736656]/25 bg-[#FFFDF9]/80 text-[#23201B] hover:border-[#4F5B4B] hover:bg-[#E5EEE7]'
                : 'border-white/35 bg-white/15 text-[#FFFDF9] backdrop-blur-md hover:bg-white/25'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('calendar')}
            className={`glass-btn min-h-[42px] md:min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:px-5 sm:text-sm ${
              scrolled
                ? 'border-[#4F5B4B] bg-[#4F5B4B] text-[#FFFDF9] hover:bg-[#3C4639]'
                : 'border-[#FFFDF9]/80 bg-[#FFFDF9] text-[#23201B] hover:bg-[#EFE3DC]'
            }`}
          >
            Book Date
          </button>
        </div>
      </div>
    </header>
  );
}
