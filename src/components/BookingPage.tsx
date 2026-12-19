import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, Check, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  buildWhatsAppBookingUrl,
  calculateEstimate,
  formatINR,
  formatReadableDate,
  isValidIndianPhone,
  normalizePhoneDigits,
} from '../lib/format';

interface BookingPageProps {
  selectedDate: string;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onBack: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventType?: string;
  eventPlace?: string;
}

export function BookingPage({
  selectedDate,
  selectedServiceIds,
  onToggleService,
  onBack,
}: BookingPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(SITE_CONFIG.eventTypes[0]);
  const [eventPlace, setEventPlace] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const estimate = calculateEstimate(SITE_CONFIG.services, selectedServiceIds);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!isValidIndianPhone(phone)) next.phone = 'Enter a valid 10-digit mobile number.';
    if (!eventType.trim()) next.eventType = 'Please choose an event type.';
    if (eventPlace.trim().length < 3) next.eventPlace = 'Please enter the venue or area name.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppBookingUrl({
      name: name.trim(),
      phone: normalizePhoneDigits(phone),
      eventType,
      eventPlace: eventPlace.trim(),
      date: selectedDate,
      services: estimate.selected,
      subtotal: estimate.subtotal,
      discountAmount: estimate.discountAmount,
      finalTotal: estimate.finalTotal,
    });

    setSubmittedUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100svh] bg-[#FAF7F2] px-4 py-8 text-[#23201B] sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={onBack}
          className="glass-btn liquid-glass mb-8 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#23201B] hover:border-[#4F5B4B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Calendar</span>
        </button>

        <div className="phone-calendar-sheet rounded-[2rem] p-6 sm:p-8">
          <div className="border-b border-[#EAE2D6] pb-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
              {SITE_CONFIG.business.name}
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium text-[#23201B] sm:text-4xl">
              Complete Your Booking
            </h1>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#E3EFE6] px-3.5 py-1.5 text-sm font-medium text-[#2B593A]">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>{formatReadableDate(selectedDate)}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="booking-name" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                Your Name *
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your full name"
                className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {errors.name && <p className="mt-1.5 text-xs font-medium text-[#8C3B36]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="booking-phone" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                Phone / WhatsApp Number *
              </label>
              <input
                id="booking-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="10-digit mobile number"
                className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none tabular-nums"
              />
              {errors.phone && <p className="mt-1.5 text-xs font-medium text-[#8C3B36]">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="booking-event-type" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                Event Type *
              </label>
              <select
                id="booking-event-type"
                value={eventType}
                onChange={(e) => {
                  setEventType(e.target.value);
                  if (errors.eventType) setErrors((prev) => ({ ...prev, eventType: undefined }));
                }}
                className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none"
              >
                {SITE_CONFIG.eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.eventType && <p className="mt-1.5 text-xs font-medium text-[#8C3B36]">{errors.eventType}</p>}
            </div>

            <div>
              <label htmlFor="booking-place" className="mb-1.5 block text-sm font-medium text-[#23201B]">
                Event Place / Venue *
              </label>
              <input
                id="booking-place"
                type="text"
                value={eventPlace}
                onChange={(e) => {
                  setEventPlace(e.target.value);
                  if (errors.eventPlace) setErrors((prev) => ({ ...prev, eventPlace: undefined }));
                }}
                placeholder="Function hall name or area in Vijayapura"
                className="min-h-[48px] w-full rounded-2xl border border-[#D8CFC1] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201B] placeholder-[#9B9082] focus:border-[#4F5B4B] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {errors.eventPlace && <p className="mt-1.5 text-xs font-medium text-[#8C3B36]">{errors.eventPlace}</p>}
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-[#23201B]">
                Selected Services (tap to add or remove)
              </span>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.services.map((service) => {
                  const selected = selectedServiceIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#4F5B4B] bg-[#4F5B4B] text-[#FFFDF9]'
                          : 'border-[#D8CFC1] bg-[#FAF7F2] text-[#635A4F] hover:border-[#4F5B4B]'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{service.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#B9D4C0]/70 bg-[#F3F8F4] p-4 text-sm">
              <div className="flex justify-between text-[#635A4F]">
                <span>Selected Date</span>
                <span className="tabular-nums font-medium text-[#23201B]">{selectedDate}</span>
              </div>
              {estimate.selected.length > 0 ? (
                <>
                  <div className="mt-2 flex justify-between text-[#635A4F]">
                    <span>
                      Subtotal ({estimate.selected.length}{' '}
                      {estimate.selected.length === 1 ? 'service' : 'services'})
                    </span>
                    <span className="tabular-nums">{formatINR(estimate.subtotal)}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-[#2B593A]">
                    <span>Discount ({estimate.discountPercent}%)</span>
                    <span className="tabular-nums font-medium">−{formatINR(estimate.discountAmount)}</span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between border-t border-[#B9D4C0]/70 pt-3 text-base font-semibold text-[#23201B]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums text-2xl text-[#4F5B4B]">
                      {formatINR(estimate.finalTotal)}
                    </span>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-xs text-[#635A4F]">
                  No services selected yet — you can still request a custom quote directly on WhatsApp.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="glass-btn inline-flex min-h-[54px] w-full items-center justify-center rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-4 text-sm font-semibold tracking-wide text-[#FFFDF9] hover:bg-[#3C4639]"
            >
              Book on WhatsApp
            </button>

            {submittedUrl && (
              <div className="rounded-2xl border border-[#B9D4C0] bg-[#E3EFE6] p-4 text-center text-sm text-[#2B593A]">
                <p>WhatsApp booking message is ready.</p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:text-[#23201B]"
                >
                  Open WhatsApp directly if it didn’t launch
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </motion.main>
  );
}
