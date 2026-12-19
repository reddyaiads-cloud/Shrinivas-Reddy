import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { CalendarDays, Calculator, ChevronDown, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { HeroTransitionType } from '../types';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onBookDate: () => void;
  onGetEstimate: () => void;
}

function getSlideVariants(transition: HeroTransitionType, reduced: boolean): Variants {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.4 } },
      exit: { opacity: 0, transition: { duration: 0.3 } },
    };
  }

  switch (transition) {
    case 'soft-fade':
      return {
        initial: { opacity: 0, scale: 1.04 },
        animate: { opacity: 1, scale: 1, transition: { duration: 1.15, ease: [0.16, 1, 0.3, 1] } },
        exit: { opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } },
      };
    case 'zoom-dissolve':
      return {
        initial: { opacity: 0, scale: 1.16 },
        animate: { opacity: 1, scale: 1, transition: { duration: 1.25, ease: [0.22, 1, 0.36, 1] } },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.85, ease: 'easeInOut' } },
      };
    case 'blur-dissolve':
      return {
        initial: { opacity: 0, filter: 'blur(18px)', scale: 1.05 },
        animate: {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          transition: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
        },
        exit: { opacity: 0, filter: 'blur(12px)', transition: { duration: 0.85, ease: 'easeInOut' } },
      };
    case 'diagonal-wipe':
      return {
        initial: { opacity: 0.4, clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', scale: 1.05 },
        animate: {
          opacity: 1,
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          scale: 1,
          transition: { duration: 1.15, ease: [0.65, 0, 0.35, 1] },
        },
        exit: { opacity: 0, transition: { duration: 0.8 } },
      };
    case 'circular-reveal':
      return {
        initial: { opacity: 0.6, clipPath: 'circle(0% at 50% 50%)', scale: 1.07 },
        animate: {
          opacity: 1,
          clipPath: 'circle(110% at 50% 50%)',
          scale: 1,
          transition: { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
        },
        exit: { opacity: 0, transition: { duration: 0.8 } },
      };
    case 'slide-mask':
      return {
        initial: { opacity: 0.4, x: '8%', clipPath: 'inset(0% 100% 0% 0%)' },
        animate: {
          opacity: 1,
          x: '0%',
          clipPath: 'inset(0% 0% 0% 0%)',
          transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
        },
        exit: { opacity: 0, x: '-4%', transition: { duration: 0.8 } },
      };
    case 'ripple-dissolve':
      return {
        initial: { opacity: 0, scale: 0.9, filter: 'blur(12px)', clipPath: 'circle(18% at 50% 50%)' },
        animate: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          clipPath: 'circle(125% at 50% 50%)',
          transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] },
        },
        exit: { opacity: 0, scale: 1.04, filter: 'blur(8px)', transition: { duration: 0.85 } },
      };
  }
}

export function HeroSection({ onBookDate, onGetEstimate }: HeroSectionProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const slides = SITE_CONFIG.heroSlides;
  const quotes = SITE_CONFIG.heroQuotes;

  const [stepIndex, setStepIndex] = useState(0);
  const slideIndex = stepIndex % slides.length;
  const quoteIndex = stepIndex % quotes.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStepIndex((prev) => prev + 1);
    }, SITE_CONFIG.heroIntervalMs);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = slides[slideIndex];
  const activeQuoteWords = useMemo(() => quotes[quoteIndex].split(' '), [quoteIndex, quotes]);
  const variants = useMemo(
    () => getSlideVariants(activeSlide.transition, reducedMotion),
    [activeSlide.transition, reducedMotion]
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#2e2923]"
    >
      {/* Background 7-image slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={`${activeSlide.id}-${stepIndex}`}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <SmartImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              fallbackTitle={activeSlide.label}
              eager={slideIndex === 0}
              className="h-full w-full"
              imgClassName="scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Warm luminous scrim melting seamlessly into the ivory pastel canvas below */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#23201B]/60 via-[#23201B]/38 to-[#23201B]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/35 to-transparent"
        />
      </div>

      {/* Hero foreground content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-24 pb-36 text-center sm:px-8 sm:pb-32">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#FFFDF9]/92 sm:text-sm">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-[#EFE3DC] text-[#EFE3DC]" aria-hidden="true" />
            <span className="tabular-nums">{SITE_CONFIG.business.rating.toFixed(1)}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.business.reviewCount} Google Reviews</span>
          <span aria-hidden="true">·</span>
          <span>
            {SITE_CONFIG.business.city}, {SITE_CONFIG.business.state}
          </span>
        </div>

        <h1 className="max-w-4xl font-display text-[clamp(2.35rem,6vw,4.75rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FFFDF9] [text-wrap:balance] drop-shadow-[0_6px_26px_rgba(24,20,16,0.38)]">
          {SITE_CONFIG.business.name}
        </h1>

        <p className="mt-4 max-w-2xl text-sm font-medium tracking-[0.08em] text-[#F5EDE2] sm:text-base">
          {SITE_CONFIG.business.tagline}
        </p>

        {/* Word-by-word animated serif italic quote */}
        <div className="mt-7 flex min-h-[4.5rem] max-w-2xl items-center justify-center sm:min-h-[4rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={quoteIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              className="font-serif text-xl italic leading-relaxed text-[#FFFDF9] drop-shadow-[0_2px_12px_rgba(24,20,16,0.35)] sm:text-2xl md:text-[1.72rem]"
            >
              “
              {activeQuoteWords.map((word, idx) => (
                <motion.span
                  key={`${quoteIndex}-${idx}`}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : Math.min(idx * 0.055, 0.7),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mr-[0.26em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              ”
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Two pastel liquid-glass buttons */}
        <div className="mt-9 flex w-full max-w-md flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={onBookDate}
            className="glass-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#FFFDF9] bg-[#FFFDF9] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#23201B] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.38)] hover:bg-[#EFE3DC] whitespace-nowrap"
          >
            <CalendarDays className="h-4 w-4 shrink-0 text-[#4F5B4B]" aria-hidden="true" />
            <span>Book Your Date</span>
          </button>

          <button
            type="button"
            onClick={onGetEstimate}
            className="glass-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#FFFDF9]/55 bg-[#FFFDF9]/18 px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFFDF9] backdrop-blur-xl hover:bg-[#FFFDF9]/30 whitespace-nowrap"
          >
            <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get Estimate</span>
          </button>
        </div>
      </div>

      {/* Bottom controls positioned comfortably above the floating estimate pill */}
      <div className="absolute inset-x-0 bottom-20 z-10 flex flex-col items-center gap-2 px-4 sm:bottom-20">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase slides">
          {slides.map((slide, idx) => {
            const isActive = idx === slideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View slide ${idx + 1}: ${slide.label}`}
                onClick={() => setStepIndex(idx)}
                className="group flex h-7 items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#23201B]'
                      : 'w-2 bg-[#23201B]/30 group-hover:bg-[#23201B]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll down to About section"
          className="hidden sm:inline-flex flex-col items-center gap-0.5 text-[11px] font-medium tracking-[0.18em] text-[#635A4F] transition-colors hover:text-[#23201B]"
        >
          <span>Scroll</span>
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
