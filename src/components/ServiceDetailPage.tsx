import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, Check, Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatINR } from '../lib/format';
import type { ServiceItem } from '../types';
import { SmartImage } from './SmartImage';

interface ServiceDetailPageProps {
  service: ServiceItem;
  selectedIds: string[];
  onToggleService: (serviceId: string) => void;
  onSelectOtherService: (service: ServiceItem) => void;
  onCheckAvailability: () => void;
  onBack: () => void;
}

export function ServiceDetailPage({
  service,
  selectedIds,
  onToggleService,
  onSelectOtherService,
  onCheckAvailability,
  onBack,
}: ServiceDetailPageProps) {
  const isAdded = selectedIds.includes(service.id);
  const otherServices = SITE_CONFIG.services.filter((s) => s.id !== service.id).slice(0, 4);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service.id, onBack]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100svh] bg-[#FAF7F2] px-4 pt-8 pb-28 text-[#23201B] sm:px-6 sm:pt-12 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={onBack}
          className="glass-btn liquid-glass mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#23201B] hover:border-[#4F5B4B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Services</span>
        </button>

        <div className="phone-calendar-sheet overflow-hidden rounded-[2rem]">
          <div className="p-3 sm:p-4">
            <SmartImage
              src={service.src}
              alt={service.alt}
              fallbackTitle={service.name}
              eager
              className="aspect-[16/10] w-full rounded-[1.5rem]"
            />
          </div>

          <div className="px-5 pt-2 pb-7 sm:px-8 sm:pb-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#EAE2D6] pb-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
                  Service Details
                </p>
                <h1 className="mt-1.5 font-display text-3xl font-medium text-[#23201B] sm:text-4xl">
                  {service.name}
                </h1>
              </div>

              <div className="text-left sm:text-right">
                <p className="tabular-nums font-display text-3xl font-semibold text-[#4F5B4B] sm:text-4xl">
                  {formatINR(service.price)}
                </p>
                {service.priceUnit && (
                  <p className="text-xs text-[#635A4F]">{service.priceUnit}</p>
                )}
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#3B352D] sm:text-base">
              {service.fullDescription}
            </p>

            <div className="mt-6 rounded-2xl border border-[#EAE2D6] bg-[#FCF9F4] p-5">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-[#4F5B4B]">
                What’s Included
              </h2>
              <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#23201B]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F5B4B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onToggleService(service.id)}
                className={`glass-btn inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors ${
                  isAdded
                    ? 'border border-[#4F5B4B] bg-[#E3EFE6] text-[#2B593A] hover:bg-[#D2E5D7]'
                    : 'border border-[#4F5B4B] bg-[#4F5B4B] text-[#FFFDF9] hover:bg-[#3C4639]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Estimate · Tap to Remove</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Estimate · {formatINR(service.price)}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onCheckAvailability}
                className="glass-btn inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#C8B69E] bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#23201B] hover:border-[#4F5B4B] hover:bg-[#EFE9E1]"
              >
                <CalendarDays className="h-4 w-4 text-[#4F5B4B]" aria-hidden="true" />
                <span>Check Dates</span>
              </button>
            </div>
          </div>
        </div>

        {/* More services quick switcher */}
        <div className="mt-10">
          <h2 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
            Explore More Services
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectOtherService(other)}
                className="liquid-glass glass-sweep group rounded-2xl p-2 text-left"
              >
                <SmartImage
                  src={other.src}
                  alt={other.alt}
                  fallbackTitle={other.name}
                  className="aspect-[4/3] w-full rounded-xl"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <p className="mt-2 truncate px-1 text-xs font-semibold text-[#23201B] sm:text-sm">
                  {other.name}
                </p>
                <p className="px-1 pb-1 text-xs text-[#4F5B4B] tabular-nums">
                  {formatINR(other.price)}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.main>
  );
}
