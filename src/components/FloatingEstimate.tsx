import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronUp, Receipt, Trash2, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { calculateEstimate, formatINR } from '../lib/format';

interface FloatingEstimateProps {
  selectedIds: string[];
  hidden: boolean;
  panelOpen: boolean;
  onPanelOpenChange: (open: boolean) => void;
  onRemoveService: (serviceId: string) => void;
  onProceedToBook: () => void;
  onBrowseServices: () => void;
}

export function FloatingEstimate({
  selectedIds,
  hidden,
  panelOpen,
  onPanelOpenChange,
  onRemoveService,
  onProceedToBook,
  onBrowseServices,
}: FloatingEstimateProps) {
  const estimate = calculateEstimate(SITE_CONFIG.services, selectedIds);

  useEffect(() => {
    if (!panelOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onPanelOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [panelOpen, onPanelOpenChange]);

  return (
    <>
      {/* Unmistakable high-contrast botanical sage Floating Estimate Pill */}
      <AnimatePresence>
        {!hidden && !panelOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
          >
            <motion.button
              type="button"
              key={`${estimate.selected.length}-${estimate.finalTotal}`}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              onClick={() => onPanelOpenChange(true)}
              aria-label="Open your estimate summary"
              className="pointer-events-auto glass-btn liquid-glass-pill inline-flex min-h-[52px] items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium text-[#FFFDF9] hover:scale-[1.02]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9]/18">
                <Receipt className="h-3.5 w-3.5 text-[#FFFDF9]" aria-hidden="true" />
              </span>

              <span className="whitespace-nowrap font-semibold">Estimate</span>

              <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#EFE3DC] px-2 text-xs font-bold text-[#23201B] tabular-nums">
                {estimate.selected.length}
              </span>

              <span aria-hidden="true" className="h-4 w-px bg-white/25" />

              <span className="tabular-nums whitespace-nowrap font-semibold text-[#F7E8D8]">
                {formatINR(estimate.finalTotal)}
              </span>

              <ChevronUp className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Airy pastel frosted Estimate Slide-up Panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Your Estimate"
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#23201B]/45 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => onPanelOpenChange(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-strong flex max-h-[85svh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl p-5 sm:rounded-3xl sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-[#C8B69E]/35 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#23201B]">
                    Your Estimate
                  </h3>
                  <p className="text-xs text-[#635A4F]">
                    {estimate.discountPercent}% direct booking discount applied automatically
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onPanelOpenChange(false)}
                  aria-label="Close estimate panel"
                  className="glass-btn liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-[#23201B]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {estimate.selected.length === 0 ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <Receipt className="mb-3 h-8 w-8 text-[#4F5B4B]/60" aria-hidden="true" />
                  <p className="font-serif text-xl font-medium text-[#23201B]">
                    No services selected yet
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#635A4F]">
                    Choose decoration, lighting, catering, or sound services to see your instant total.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onPanelOpenChange(false);
                      onBrowseServices();
                    }}
                    className="glass-btn mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-2.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639]"
                  >
                    <span>Browse Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  <ul className="my-4 flex-1 divide-y divide-[#C8B69E]/25 overflow-y-auto pr-1">
                    {estimate.selected.map((service) => (
                      <li key={service.id} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#23201B]">
                            {service.name}
                          </p>
                          <p className="tabular-nums text-xs text-[#635A4F]">
                            {formatINR(service.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveService(service.id)}
                          aria-label={`Remove ${service.name}`}
                          className="glass-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C8B69E]/45 text-[#635A4F] hover:border-[#B8655F] hover:bg-[#F5DFDD] hover:text-[#8C3B36]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 border-t border-[#C8B69E]/35 pt-4 text-sm">
                    <div className="flex justify-between text-[#635A4F]">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-[#23201B]">
                        {formatINR(estimate.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#2B593A]">
                      <span>Discount ({estimate.discountPercent}%)</span>
                      <span className="tabular-nums font-medium">
                        −{formatINR(estimate.discountAmount)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-[#C8B69E]/30 pt-2.5 text-base font-semibold text-[#23201B]">
                      <span>Estimated Total</span>
                      <span className="tabular-nums text-2xl text-[#4F5B4B]">
                        {formatINR(estimate.finalTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between rounded-xl border border-[#B9D4C0]/60 bg-[#E3EFE6]/65 px-3 py-2 text-xs text-[#2B593A]">
                      <span>Other companies approx. {formatINR(estimate.competitorTotal)}</span>
                      <span className="tabular-nums font-semibold">
                        You save {formatINR(estimate.totalSavingsVsCompetitor)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onPanelOpenChange(false);
                      onProceedToBook();
                    }}
                    className="glass-btn mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-3.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639]"
                  >
                    <span>Proceed to Book</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
