import { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Plus,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatINR } from '../lib/format';
import type { ProjectItem, ServiceItem } from '../types';
import { SmartImage } from './SmartImage';

interface ProjectDetailPageProps {
  project: ProjectItem;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onCheckAvailability: () => void;
  onBack: () => void;
}

const CATEGORY_SERVICES: Record<ProjectItem['category'], string[]> = {
  Wedding: ['stage-decoration', 'mandap', 'flower-decoration', 'lighting', 'entry-gate', 'photo-video'],
  Birthday: ['balloon-theme', 'lighting', 'dj-sound', 'photo-video', 'catering', 'chairs-seating'],
  Others: ['flower-decoration', 'stage-decoration', 'lighting', 'chairs-seating', 'sound-system', 'catering'],
};

export function ProjectDetailPage({
  project,
  selectedServiceIds,
  onToggleService,
  onSelectProject,
  onCheckAvailability,
  onBack,
}: ProjectDetailPageProps) {
  const categoryProjects = useMemo(
    () => SITE_CONFIG.projects.filter((p) => p.category === project.category),
    [project.category]
  );

  const currentIdx = categoryProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    categoryProjects[(currentIdx - 1 + categoryProjects.length) % categoryProjects.length];
  const nextProject = categoryProjects[(currentIdx + 1) % categoryProjects.length];

  const suggestedServices = useMemo<ServiceItem[]>(() => {
    const ids = CATEGORY_SERVICES[project.category] ?? [];
    const results: ServiceItem[] = [];
    for (const id of ids) {
      const found = SITE_CONFIG.services.find((s) => s.id === id);
      if (found) results.push(found);
    }
    return results;
  }, [project.category]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project.id, onBack]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-[100svh] bg-[#FAF7F2] px-4 pt-8 pb-28 text-[#23201B] sm:px-6 sm:pt-12 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        {/* Top bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="glass-btn liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#23201B] hover:border-[#4F5B4B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Our Work</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              aria-label={`Previous ${project.category} setup`}
              className="glass-btn liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-[#23201B] hover:border-[#4F5B4B]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="tabular-nums text-xs font-medium text-[#635A4F]">
              {currentIdx + 1} / {categoryProjects.length}
            </span>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              aria-label={`Next ${project.category} setup`}
              className="glass-btn liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-[#23201B] hover:border-[#4F5B4B]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main project card */}
        <div className="phone-calendar-sheet overflow-hidden rounded-[2rem]">
          <div className="p-3 sm:p-4">
            <SmartImage
              src={project.src}
              alt={project.alt}
              fallbackTitle={project.title}
              eager
              className="aspect-[16/10] w-full rounded-[1.5rem]"
            />
          </div>

          <div className="px-5 pt-2 pb-7 sm:px-8 sm:pb-9">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#4F5B4B]">
              <span>{project.category} Setup</span>
              <span aria-hidden="true" className="text-[#C8B69E]">·</span>
              <span className="inline-flex items-center gap-1 text-[#635A4F] font-medium">
                <MapPin className="h-3.5 w-3.5 text-[#4F5B4B]" aria-hidden="true" />
                {project.location}
              </span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-medium text-[#23201B] sm:text-4xl">
              {project.title}
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-[#3B352D] sm:text-base">
              {project.description} Every element—color palette, floral density, drapes, and lighting warmth—can be tailored to match your venue dimensions and family theme.
            </p>

            {/* Add matching services right from this page */}
            <div className="mt-7 border-t border-[#EAE2D6] pt-6">
              <h2 className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
                Add Services From This {project.category} Setup
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {suggestedServices.map((service) => {
                  const isAdded = selectedServiceIds.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors ${
                        isAdded
                          ? 'border-[#4F5B4B]/60 bg-[#E3EFE6]/70'
                          : 'border-[#EAE2D6] bg-[#FCF9F4]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#23201B]">
                          {service.name}
                        </p>
                        <p className="tabular-nums text-xs text-[#635A4F]">
                          {formatINR(service.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className={`glass-btn inline-flex min-h-[42px] shrink-0 items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                          isAdded
                            ? 'bg-[#4F5B4B] text-[#FFFDF9] hover:bg-[#3C4639]'
                            : 'border border-[#4F5B4B]/35 bg-[#FFFDF9] text-[#23201B] hover:border-[#4F5B4B] hover:bg-[#E5EEE7]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onCheckAvailability}
                className="glass-btn inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full border border-[#4F5B4B] bg-[#4F5B4B] px-6 py-3.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#3C4639]"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>Check Date & Book</span>
              </button>
              <button
                type="button"
                onClick={onBack}
                className="glass-btn inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#C8B69E] bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#23201B] hover:bg-[#EFE9E1]"
              >
                Browse More Work
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
