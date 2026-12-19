import { motion } from 'framer-motion';
import { ArrowDown, Plus, Trash2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { calculateEstimate, formatINR } from '../lib/format';
import { AnimatedCounter } from './AnimatedCounter';
import { SmartImage } from './SmartImage';

interface EstimateSummarySectionProps {
  selectedIds: string[];
  onRemoveService: (serviceId: string) => void;
  onBrowseServices: () => void;
  onScrollToCalendar: () => void;
}

export function EstimateSummarySection({
  selectedIds,
  onRemoveService,
  onBrowseServices,
  onScrollToCalendar,
}: EstimateSummarySectionProps) {
  const estimate = calculateEstimate(SITE_CONFIG.services, selectedIds);
  const hasSelection = estimate.selected.length > 0;

  return (
    <section
      id="estimate-summary"
      className="relative mx-auto max-w-4xl scroll-mt-20 px-4 pt-4 pb-5 sm:px-6 md:pt-6 md:pb-6 lg:px-8"
    >
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
          Your Selection
        </p>
        <h2 className="mt-1.5 font-display text-[clamp(1.8rem,3.4vw,2.65rem)] font-medium leading-tight text-[#23201B]">
          Selected Services &amp; Total Estimate
        </h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm text-[#635A4F]">
          Review everything you picked below with your {estimate.discountPercent}% discount applied automatically.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="phone-calendar-sheet overflow-hidden rounded-[2rem]"
      >
        {!hasSelection ? (
          <div className="flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
            <p className="font-serif text-xl font-medium text-[#23201B] sm:text-2xl">
              No services selected yet
            </p>
            <p className="mt-2 max-w-md text-sm text-[#635A4F]">
              Tap &ldquo;Add&rdquo; on any service above to see your itemized list and final discounted total right here.
            </p>
            <button
              type="button"
              onClick={onBrowseServices}
              className="glass-btn mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-2.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Select Services</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#EAE2D6]">
            {/* Selected items list */}
            <ul className="divide-y divide-[#F1EAE0] px-4 py-2 sm:px-7">
              {estimate.selected.map((service) => (
                <li
                  key={service.id}
                  className="flex items-center gap-3 py-3.5 sm:gap-4 sm:py-4"
                >
                  <SmartImage
                    src={service.src}
                    alt={service.alt}
                    fallbackTitle={service.name}
                    className="h-12 w-12 shrink-0 rounded-xl sm:h-14 sm:w-14"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-serif text-base font-semibold text-[#23201B] sm:text-lg">
                      {service.name}
                    </h3>
                    <p className="truncate text-xs text-[#635A4F]">
                      {service.priceUnit || 'Base package'}
                    </p>
                  </div>

                  <p className="shrink-0 tabular-nums text-sm font-semibold text-[#23201B] sm:text-base">
                    {formatINR(service.price)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onRemoveService(service.id)}
                    aria-label={`Remove ${service.name} from estimate`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD5C7] bg-[#FAF7F2] text-[#635A4F] transition-colors hover:border-[#B8655F] hover:bg-[#F5DFDD] hover:text-[#8C3B36]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Totals after discount */}
            <div className="bg-gradient-to-br from-[#E5EEE7]/75 via-[#F4F8F4] to-[#FFFDF9] px-5 py-5 sm:px-7 sm:py-6">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#635A4F]">
                  <span>
                    Subtotal ({estimate.selected.length}{' '}
                    {estimate.selected.length === 1 ? 'service' : 'services'})
                  </span>
                  <span className="tabular-nums font-medium text-[#23201B]">
                    {formatINR(estimate.subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#2B593A]">
                  <span>Special Discount ({estimate.discountPercent}% OFF)</span>
                  <span className="tabular-nums font-semibold">
                    −{formatINR(estimate.discountAmount)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-[#B9D4C0]/70 pt-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#4F5B4B]">
                    TOTAL AFTER DISCOUNT
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
                    <span className="tabular-nums font-display text-3xl font-semibold text-[#23201B] sm:text-4xl">
                      <AnimatedCounter
                        value={estimate.finalTotal}
                        formatter={formatINR}
                        animateOnChange
                        durationMs={550}
                      />
                    </span>
                    <span className="tabular-nums text-sm text-[#635A4F]/75 line-through sm:text-base">
                      {formatINR(estimate.subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#2B593A]">
                    You save {formatINR(estimate.totalSavingsVsCompetitor)} vs. typical market rates
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onBrowseServices}
                    className="glass-btn min-h-[44px] rounded-full border border-[#4F5B4B]/35 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#23201B] hover:border-[#4F5B4B] hover:bg-[#E5EEE7] sm:text-sm"
                  >
                    + Add More
                  </button>
                  <button
                    type="button"
                    onClick={onScrollToCalendar}
                    className="glass-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-5 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#3C4639] sm:text-sm"
                  >
                    <span>Book Your Date</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
