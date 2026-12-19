import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, RotateCcw, ShieldCheck } from 'lucide-react';

const COOKIE_SETTINGS_KEY = 'bhadra_cookie_settings_v2';

interface CookieSettings {
  essential: true;
  preferences: boolean;
  savedAt: string;
}

const FAQS = [
  {
    q: 'How do I book a wedding, birthday, or maternity setup?',
    a: 'Tap any soft green available date on the calendar, fill in your event details, pick your services, and send the ready summary directly to WhatsApp to confirm your booking.',
  },
  {
    q: 'Can we customize themes, flowers, and colors?',
    a: 'Yes. Every stage, mandap, engagement ring, and birthday arch is tailored to your venue size, outfit colors, lighting mood, and budget.',
  },
  {
    q: 'How early should we reserve our date?',
    a: 'Book weddings and peak weekend dates 3–6 weeks ahead. Birthdays, engagements, and baby showers can usually be confirmed 1–2 weeks prior.',
  },
  {
    q: 'Do you handle decoration, lighting, catering, and sound together?',
    a: 'Yes. Everything is coordinated by one dedicated Vijayapura team—flowers, stage, gate, mandap, lighting, orchestra, DJ, sound system, catering, chairs, and photography.',
  },
  {
    q: 'When does setup begin and finish?',
    a: 'Our team arrives well ahead of your ceremony so drapes, fresh flowers, lighting, and seating are completed and photo-ready before your first guest arrives.',
  },
];

function loadCookieSettings(): CookieSettings | null {
  try {
    const raw = localStorage.getItem(COOKIE_SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieSettings>;
    if (typeof parsed.preferences === 'boolean') {
      return {
        essential: true,
        preferences: parsed.preferences,
        savedAt: parsed.savedAt ?? '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function FaqCookiesSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [savedSettings, setSavedSettings] = useState<CookieSettings | null>(() =>
    loadCookieSettings()
  );
  const [preferencesEnabled, setPreferencesEnabled] = useState<boolean>(() => {
    const loaded = loadCookieSettings();
    return loaded ? loaded.preferences : true;
  });
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const persistChoice = (prefs: boolean, label: string) => {
    const next: CookieSettings = {
      essential: true,
      preferences: prefs,
      savedAt: new Date().toLocaleDateString('en-IN'),
    };
    setPreferencesEnabled(prefs);
    setSavedSettings(next);
    try {
      localStorage.setItem(COOKIE_SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setStatusNotice(label);
    window.setTimeout(() => setStatusNotice(null), 2600);
  };

  const clearSavedBrowserData = () => {
    try {
      localStorage.removeItem(COOKIE_SETTINGS_KEY);
      sessionStorage.removeItem('bhadra_selected_services_v1');
    } catch {
      // ignore storage errors
    }
    setSavedSettings(null);
    setPreferencesEnabled(true);
    setStatusNotice('Saved cookie preferences cleared.');
    window.setTimeout(() => setStatusNotice(null), 2600);
  };

  return (
    <section
      id="faqs"
      className="relative border-y border-[#C8B69E]/25 bg-[#F2ECE3]/65 py-10 md:py-14"
    >
      <div className="mx-auto grid max-w-6xl scroll-mt-20 grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* LEFT: FAQs Accordion */}
        <div className="lg:col-span-7">
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
              Questions & Answers
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-tight text-[#23201B]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="phone-calendar-sheet divide-y divide-[#EAE2D6] overflow-hidden rounded-[1.75rem]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#FCF9F4]"
                  >
                    <span className="font-serif text-[17px] font-semibold leading-snug text-[#23201B] sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#4F5B4B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-[#635A4F]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Effective, interactive Cookie Policy & Controls */}
        <div id="cookies" className="lg:col-span-5">
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
              Privacy & Storage
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium leading-tight text-[#23201B]">
              Cookie Policy
            </h2>
          </div>

          <div className="phone-calendar-sheet flex flex-col justify-between gap-4 rounded-[1.75rem] p-5 sm:p-6">
            <p className="text-xs leading-relaxed text-[#635A4F] sm:text-sm">
              We keep your data private and never sell or share personal details with advertisers. Below is exactly how this website uses browser storage and cookies:
            </p>

            {/* Interactive Cookie Categories */}
            <div className="space-y-3">
              {/* Category 1: Essential (Always On) */}
              <div className="rounded-2xl border border-[#EAE2D6] bg-[#FCF9F4] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#4F5B4B]" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-[#23201B]">
                      Essential Cookies
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#E3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#2B593A]">
                    Always on
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#635A4F]">
                  Required to keep your selected estimate items during browsing, display calendar availability, and preserve admin sign-in state.
                </p>
              </div>

              {/* Category 2: Preference Storage (Real Toggle) */}
              <div className="rounded-2xl border border-[#EAE2D6] bg-[#FCF9F4] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#23201B]">
                    Preference Storage
                  </h3>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferencesEnabled}
                    aria-label="Toggle preference storage cookies"
                    onClick={() => setPreferencesEnabled((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                      preferencesEnabled ? 'bg-[#4F5B4B]' : 'bg-[#D6CEC2]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-[#FFFDF9] shadow-sm transition-transform ${
                        preferencesEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#635A4F]">
                  Remembers your chosen category filter, cookie consent choice, and last viewed calendar preferences between visits.
                </p>
              </div>

              {/* Category 3: Tracking / Ads (None used) */}
              <div className="rounded-2xl border border-[#EAE2D6] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#635A4F]">
                <span className="font-semibold text-[#23201B]">Advertising & Tracking:</span>{' '}
                None. This site does not load third-party ad pixels or sell browsing behavior.
              </div>
            </div>

            {/* Real control buttons */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#EAE2D6] pt-4">
              <button
                type="button"
                onClick={() => persistChoice(preferencesEnabled, 'Cookie preferences saved.')}
                className="glass-btn min-h-[42px] flex-1 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#3C4639]"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={() => persistChoice(false, 'Essential cookies only saved.')}
                className="glass-btn min-h-[42px] rounded-full border border-[#C8B69E] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#23201B] hover:border-[#4F5B4B]"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={clearSavedBrowserData}
                aria-label="Clear saved cookie preferences"
                title="Reset preferences"
                className="glass-btn flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#D8CFC1] bg-[#FAF7F2] text-[#635A4F] hover:border-[#8C3B36] hover:text-[#8C3B36]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {(statusNotice || savedSettings) && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2B593A]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {statusNotice ??
                    `Saved (${savedSettings?.preferences ? 'Essential + Preferences' : 'Essential only'}${
                      savedSettings?.savedAt ? ` · ${savedSettings.savedAt}` : ''
                    })`}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
