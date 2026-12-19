import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { AnimatedCounter } from './AnimatedCounter';
import { SmartImage } from './SmartImage';

export function AboutSection() {
  const { about, business } = SITE_CONFIG;

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="phone-calendar-sheet overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-9"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9">
          {/* LEFT: Stylish framed profile photo */}
          <div className="flex justify-center md:col-span-4 md:justify-start">
            <div className="relative w-44 sm:w-52 md:w-full md:max-w-[260px]">
              {/* Soft decorative pastel backing frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 -right-2.5 h-full w-full rounded-[1.6rem] bg-gradient-to-br from-[#EFE3DC] via-[#E8EFE9] to-[#E2D8C9]"
              />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[#C8B69E]/55 bg-[#FFFDF9] p-1.5 shadow-[0_14px_34px_-16px_rgba(35,32,27,0.22)]">
                <SmartImage
                  src={about.clientPhoto.src}
                  alt={about.clientPhoto.alt}
                  fallbackTitle={business.shortName}
                  eager
                  className="aspect-[4/5] w-full rounded-[1.15rem]"
                  imgClassName="object-top"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Stylish introduction details + animated counters */}
          <div className="flex flex-col justify-between gap-6 md:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.18em] text-[#4F5B4B]">
                <span>Meet the Studio</span>
                <span aria-hidden="true" className="text-[#C8B69E]">·</span>
                <span className="inline-flex items-center gap-1 font-medium tracking-normal text-[#635A4F]">
                  <MapPin className="h-3.5 w-3.5 text-[#4F5B4B]" aria-hidden="true" />
                  {business.city}, {business.state}
                </span>
              </div>

              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.12] text-[#23201B] [text-wrap:balance]">
                {about.heading}
              </h2>

              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#463F36] sm:text-[15px]">
                {about.story}
              </p>
            </div>

            {/* Clean integrated stats bar */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {about.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-[#EAE2D6] bg-gradient-to-br from-[#FAF7F2] to-[#F3EEE6] px-4 py-3.5"
                >
                  <div className="font-display text-2xl font-semibold text-[#4F5B4B] sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium leading-snug text-[#635A4F] sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
