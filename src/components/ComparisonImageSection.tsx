import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

export function ComparisonImageSection() {
  return (
    <section
      id="price-comparison"
      className="relative w-full scroll-mt-20 bg-gradient-to-b from-[#FAF7F2] via-[#ECE4D8]/80 to-[#FAF7F2] px-4 py-3 sm:px-6 md:py-4 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl"
      >
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8B69E]/45 shadow-[0_18px_46px_-22px_rgba(35,32,27,0.38)]">
          <img
            src={SITE_CONFIG.comparisonImage.src}
            alt={SITE_CONFIG.comparisonImage.alt}
            loading="lazy"
            className="block h-auto w-full object-contain sepia-[0.06] contrast-[1.03] saturate-[0.94] brightness-[1.03]"
          />
          {/* Soft warm radial vignette so the dark wood harmonizes naturally with the pastel linen canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[1.75rem] shadow-[inset_0_0_38px_rgba(35,29,22,0.28)] ring-1 ring-inset ring-[#FAF7F2]/20"
          />
        </div>
      </motion.div>
    </section>
  );
}
