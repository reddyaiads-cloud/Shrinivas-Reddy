import { SITE_CONFIG } from '../config/siteConfig';
import type { ServiceItem } from '../types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${SITE_CONFIG.pricing.currencySymbol}${inrFormatter.format(safe)}`;
}

export function calculateEstimate(services: ServiceItem[], selectedIds: string[]) {
  const selected = services.filter((s) => selectedIds.includes(s.id));
  const subtotal = selected.reduce((sum, s) => sum + s.price, 0);
  const discountPercent = SITE_CONFIG.pricing.discountPercent;
  const markupPercent = SITE_CONFIG.pricing.competitorMarkupPercent;

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;
  const competitorTotal = Math.round(subtotal * (1 + markupPercent / 100));
  const totalSavingsVsCompetitor = competitorTotal - finalTotal;

  return {
    selected,
    subtotal,
    discountPercent,
    markupPercent,
    discountAmount,
    finalTotal,
    competitorTotal,
    totalSavingsVsCompetitor,
  };
}

/** Local YYYY-MM-DD key without timezone shifts */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateKey: string): string {
  if (!dateKey) return '';
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  // Accept standard 10-digit mobile number or 12 digits prefixed with 91
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits.slice(0, 10);
}

export function buildWhatsAppBookingUrl(params: {
  name: string;
  phone: string;
  eventType: string;
  eventPlace: string;
  date: string;
  services: ServiceItem[];
  subtotal: number;
  discountAmount: number;
  finalTotal: number;
}): string {
  const serviceLines =
    params.services.length > 0
      ? params.services.map((s) => `• ${s.name} (${formatINR(s.price)})`).join('\n')
      : '• Custom package (to be discussed)';

  const lines = [
    `Hello *${SITE_CONFIG.business.name}*,`,
    `I would like to book your services for my upcoming celebration.`,
    ``,
    `*Booking Details*`,
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Event Type: ${params.eventType}`,
    `Event Place: ${params.eventPlace}`,
    `Preferred Date: ${formatReadableDate(params.date)} (${params.date})`,
    ``,
    `*Selected Services*`,
    serviceLines,
    ``,
    ...(params.services.length > 0
      ? [
          `Subtotal: ${formatINR(params.subtotal)}`,
          `Discount (${SITE_CONFIG.pricing.discountPercent}%): -${formatINR(params.discountAmount)}`,
          `*Estimated Total: ${formatINR(params.finalTotal)}*`,
        ]
      : [`*Estimated Total: To be quoted after consultation*`]),
    ``,
    `Please confirm availability and share the next steps.`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SITE_CONFIG.business.whatsappNumber}?text=${encoded}`;
}

export function buildWhatsAppQuickUrl(message?: string): string {
  const text =
    message ??
    `Hello ${SITE_CONFIG.business.name}, I would like to enquire about event decoration and availability.`;
  return `https://wa.me/${SITE_CONFIG.business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
