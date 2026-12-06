import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SolutionsConfig } from '../types/template';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useMediaQuery,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface SolutionsSectionProps {
  solutions: SolutionsConfig;
}

export function SolutionsSection({ solutions }: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState<string>(solutions.items[0]?.id ?? '');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  // Full-bleed atmospheric background glides with smooth vertical depth
  const bgY = useParallaxPercent(smoothProgress, ['-8%', '8%'], parallaxActive);

  // Left frosted panel & right floating detail card move at distinct depth planes
  const leftPanelY = useParallaxOffset(
    smoothProgress,
    isDesktop ? [28, -24] : [12, -12],
    parallaxActive,
  );
  const rightCardY = useParallaxOffset(
    smoothProgress,
    isDesktop ? [56, -38] : [16, -16],
    parallaxActive,
  );

  const activeSolution =
    solutions.items.find((item) => item.id === activeId) ?? solutions.items[0];

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id={solutions.id}
      className="relative min-h-[640px] lg:min-h-[720px] w-full overflow-hidden flex items-center py-20 lg:py-24 bg-[#2C5566]"
    >
      {/* Smooth crossfading background photos per solution with scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: parallaxActive ? 1.14 : 1 }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {solutions.items.map((item) => {
          const isCurrent = item.id === activeSolution.id;
          const hasError = failedImages[item.id];
          return (
            <div
              key={item.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isCurrent
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.04] pointer-events-none'
              }`}
            >
              {!hasError ? (
                <img
                  src={item.backgroundImage}
                  alt={item.backgroundAlt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(item.id)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2B667A] via-[#3A7D8C] to-[#234C56]" />
              )}
            </div>
          );
        })}
      </motion.div>

      {/* Subtle directional vignette */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#132E38]/28 via-transparent to-[#10262F]/22 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1140px] w-full mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          {/* Left frosted deep-teal selector card */}
          <motion.div
            style={{ y: leftPanelY }}
            className="lg:col-span-6 xl:col-span-5 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
              className="rounded-[24px] bg-[var(--brand-panel)] backdrop-blur-md p-8 sm:p-10 md:p-11 text-white shadow-[0_24px_56px_-18px_rgba(12,42,54,0.42)] border border-white/12"
            >
              <h2 className="text-[clamp(2rem,3.3vw,2.75rem)] leading-[1.08] tracking-[-0.025em]">
                <span className="block font-bold text-white/55">
                  {solutions.headingAccentLine}
                </span>
                <span className="block font-extrabold text-white">
                  {solutions.headingMainLines[0]}
                </span>
                <span className="block font-extrabold text-white">
                  {solutions.headingMainLines[1]}
                </span>
              </h2>

              <div
                className="mt-8 flex flex-col gap-3"
                role="tablist"
                aria-label="Solution categories"
              >
                {solutions.items.map((item, index) => {
                  const isSelected = item.id === activeSolution.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`solution-panel-${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{
                        duration: 0.55,
                        delay: 0.14 + index * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                      whileTap={parallaxActive ? { scale: 0.985 } : undefined}
                      className={`group w-full flex items-center justify-between gap-4 rounded-full pl-6 pr-2 py-2 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isSelected
                          ? 'bg-white/22 border border-white/40 text-white shadow-xs'
                          : 'bg-white/10 hover:bg-white/18 border border-white/16 text-white/90'
                      }`}
                    >
                      <span className="text-[13.5px] font-medium truncate">
                        {item.label}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full bg-white text-[var(--brand-heading)] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isSelected ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-4 h-4" strokeWidth={2} />
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right lower floating light frosted detail card */}
          <motion.div
            style={{ y: rightCardY }}
            className="lg:col-span-6 xl:col-span-7 flex lg:justify-end will-change-transform"
          >
            <motion.div
              id={`solution-panel-${activeSolution.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
              className="w-full sm:max-w-[300px] rounded-[20px] bg-white/84 backdrop-blur-md p-6 md:p-7 shadow-[0_20px_44px_-16px_rgba(14,38,48,0.28)] border border-white/55 overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSolution.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <h3 className="text-[18px] font-bold leading-[1.25] tracking-[-0.015em] text-[var(--brand-heading)]">
                    {activeSolution.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.68] text-[#354B56]">
                    {activeSolution.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

