import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { ProjectItem, WorkCategory } from '../types';
import { SmartImage } from './SmartImage';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const categories = SITE_CONFIG.workCategories;
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('Wedding');
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  const filteredProjects = useMemo<ProjectItem[]>(
    () => SITE_CONFIG.projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeCategory]);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => setIsPaused(false), 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const stepSlide = useCallback((direction: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-work-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.8;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === 1) {
      if (el.scrollLeft >= maxScroll - 12) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: step, behavior: 'smooth' });
    } else {
      if (el.scrollLeft <= 12) el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      else el.scrollBy({ left: -step, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const id = window.setInterval(() => stepSlide(1), SITE_CONFIG.workAutoSlideMs);
    return () => window.clearInterval(id);
  }, [isPaused, reducedMotion, stepSlide, activeCategory]);

  return (
    <section
      id="work"
      className="relative border-y border-[#C8B69E]/25 bg-[#F2ECE3]/65 py-10 md:py-14"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">Portfolio</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-tight text-[#23201B]">
              Our Work
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#635A4F]">
              Tap any wedding, birthday, or celebration setup to open its full page and add services.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by event category"
            className="liquid-glass inline-flex w-fit items-center gap-1 rounded-full p-1.5"
          >
            {categories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative min-h-[44px] whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors sm:min-h-[40px] ${
                    active ? 'text-[#FFFDF9]' : 'text-[#635A4F] hover:text-[#23201B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#4F5B4B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="relative mt-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => {
            setIsPaused(true);
            if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
          }}
          onTouchEnd={scheduleResume}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                ref={scrollRef}
                className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 scroll-smooth"
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    data-work-card
                    className="liquid-glass glass-sweep group w-[82%] shrink-0 snap-start rounded-3xl p-3 sm:w-[46%] lg:w-[32%]"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="block w-full text-left"
                      aria-label={`View full details for ${project.title}`}
                    >
                      <SmartImage
                        src={project.src}
                        alt={project.alt}
                        fallbackTitle={project.title}
                        className="aspect-[4/3] w-full rounded-2xl"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="px-1.5 pt-4 pb-1.5">
                        <h3 className="truncate font-serif text-xl font-semibold text-[#23201B]">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#635A4F]">
                          {project.description}
                        </p>
                        <p className="mt-2.5 text-[11px] font-medium tracking-wide text-[#4F5B4B]/85">
                          {project.category} <span aria-hidden="true">·</span> {project.location}
                        </p>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 hidden items-center justify-end gap-3 md:flex">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                stepSlide(-1);
                scheduleResume();
              }}
              aria-label="Previous projects"
              className="glass-btn liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-[#23201B] hover:border-[#4F5B4B]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                stepSlide(1);
                scheduleResume();
              }}
              aria-label="Next projects"
              className="glass-btn liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-[#23201B] hover:border-[#4F5B4B]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
