import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatINR } from '../lib/format';
import type { ServiceItem } from '../types';
import { SmartImage } from './SmartImage';

interface ServicesSectionProps {
  selectedIds: string[];
  onToggleService: (serviceId: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({
  selectedIds,
  onToggleService,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-3 pt-10 pb-5 sm:px-6 md:pt-14 md:pb-6 lg:px-8"
    >
      <div className="mb-8 px-1 sm:mb-10 sm:px-0">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
          Services & Pricing
        </p>
        <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-tight text-[#23201B]">
          Curate Your Celebration
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[#635A4F]">
          Tap any service to open its full page with details, or press Add to include it in your estimate ({SITE_CONFIG.pricing.discountPercent}% off applied automatically).
        </p>
      </div>

      {/* Strict 2 columns on BOTH mobile and desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
        {SITE_CONFIG.services.map((service) => {
          const isAdded = selectedIds.includes(service.id);
          return (
            <motion.article
              key={service.id}
              whileTap={{ scale: 0.99 }}
              className={`liquid-glass glass-sweep group flex flex-col overflow-hidden rounded-2xl p-2 transition-all sm:rounded-3xl sm:p-3.5 ${
                isAdded
                  ? 'border-[#4F5B4B]/65 bg-[#E5EEE7]/75 shadow-[0_14px_34px_-18px_rgba(79,91,75,0.45)]'
                  : 'border-[#736656]/15'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="flex flex-1 flex-col text-left"
                aria-label={`Open full details page for ${service.name}`}
              >
                <SmartImage
                  src={service.src}
                  alt={service.alt}
                  fallbackTitle={service.name}
                  className="aspect-[4/3] w-full rounded-xl sm:aspect-[16/10] sm:rounded-2xl"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="flex flex-1 flex-col px-1 pt-3 pb-2 sm:px-1.5 sm:pt-4">
                  <h3 className="font-serif text-base font-semibold leading-snug text-[#23201B] sm:text-xl md:text-2xl">
                    {service.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[11px] leading-snug text-[#635A4F] sm:text-sm">
                    {service.shortDescription}
                  </p>
                </div>
              </button>

              <div className="mt-auto flex flex-col gap-2 border-t border-[#C8B69E]/30 px-1 pt-2.5 pb-1 sm:flex-row sm:items-center sm:justify-between sm:px-1.5 sm:pt-3">
                <div className="min-w-0">
                  <p className="tabular-nums text-sm font-semibold text-[#23201B] sm:text-lg">
                    {formatINR(service.price)}
                  </p>
                  {service.priceUnit && (
                    <p className="truncate text-[10px] text-[#635A4F] sm:text-[11px]">
                      {service.priceUnit}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleService(service.id)}
                  className={`glass-btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold tracking-wide transition-colors sm:w-auto sm:px-4 sm:text-sm whitespace-nowrap ${
                    isAdded
                      ? 'border border-[#4F5B4B] bg-[#4F5B4B] text-[#FFFDF9] hover:bg-[#3C4639]'
                      : 'border border-[#4F5B4B]/35 bg-[#FFFDF9] text-[#23201B] hover:border-[#4F5B4B] hover:bg-[#E5EEE7]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Add</span>
                    </>
                  )}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
