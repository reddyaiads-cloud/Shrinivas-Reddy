import { ExternalLink, MapPin, MessageCircle, MoreVertical, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppQuickUrl } from '../lib/format';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { business } = SITE_CONFIG;
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative mt-0 border-t border-[#C8B69E]/35 bg-[#F2ECE3] px-4 pt-10 pb-24 sm:px-6 md:pb-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <h2 className="font-display text-2xl font-medium text-[#23201B] sm:text-3xl">
              {business.name}
            </h2>
            <p className="mt-1.5 font-serif text-lg italic text-[#4F5B4B]">
              {business.tagline}
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-[#3B352D]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F5B4B]" aria-hidden="true" />
              <span>{business.addressLine}</span>
            </div>
            <p className="mt-2 pl-6.5 text-xs text-[#635A4F]">{business.hours}</p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-6 md:items-end">
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={`tel:${business.phoneTel}`}
                className="glass-btn liquid-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#23201B] hover:border-[#4F5B4B] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#4F5B4B]" aria-hidden="true" />
                <span className="tabular-nums">{business.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppQuickUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={business.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn liquid-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#23201B] hover:border-[#4F5B4B] whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4 text-[#4F5B4B]" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8B69E]/35 pt-6">
          <p className="text-xs text-[#635A4F]">
            © {year} {business.copyrightHolder}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Open admin panel"
            className="glass-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#C8B69E]/55 bg-[#FFFDF9]/85 px-4 py-2 text-xs font-semibold text-[#4F5B4B] transition-colors hover:border-[#4F5B4B] hover:bg-[#E5EEE7]"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin Panel</span>
            <MoreVertical className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
