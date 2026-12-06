import { useRef, useState } from 'react';
import { motion, useTransform } from 'motion/react';
import type { AboutConfig } from '../types/template';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useMediaQuery,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface AboutSectionProps {
  about: AboutConfig;
}

export function AboutSection({ about }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  // Rounded image card glides calmly upward as the user scrolls past
  const cardY = useParallaxOffset(
    smoothProgress,
    isDesktop ? [52, -52] : [20, -20],
    parallaxActive,
  );

  // Subtle counter-glide & gentle settle inside the rounded image frame
  const innerImageY = useParallaxPercent(smoothProgress, ['-7%', '7%'], parallaxActive);
  const innerImageScale = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [1.13, 1.03] : [1, 1],
  );

  // Overlapping left headline moves at a gentler opposing parallax rate on desktop
  const headlineY = useParallaxOffset(
    smoothProgress,
    isDesktop ? [20, -18] : [0, 0],
    parallaxActive,
  );

  return (
    <section
      ref={sectionRef}
      id={about.id}
      className="relative about-ambient-bg py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* Left editorial copy column with signature overlapping display headline */}
          <div className="lg:col-span-5 relative z-20 lg:pr-6">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-3"
            >
              {about.eyebrow}
            </motion.p>

            <motion.div style={{ y: headlineY }} className="will-change-transform">
              <motion.h2
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_EDITORIAL }}
                className="text-[clamp(2.2rem,3.6vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[var(--brand-heading)] lg:w-[146%] [text-wrap:balance]"
              >
                {about.headline}
              </motion.h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-7 text-[13.5px] md:text-[14px] leading-[1.72] text-[var(--ink-secondary)] max-w-[335px]"
            >
              {about.bodyParagraph}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-6 text-[15px] md:text-[16px] leading-[1.5] font-semibold text-[var(--ink-primary)] max-w-[325px]"
            >
              {about.missionStatement}
            </motion.p>
          </div>

          {/* Right featured rounded photograph gliding smoothly upward on scroll */}
          <div className="lg:col-span-7 relative z-10 lg:pl-4">
            <motion.div
              style={{ y: cardY }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
              className="relative rounded-[20px] overflow-hidden bg-[#E5EAEC] shadow-[0_28px_64px_-22px_rgba(24,52,64,0.28)] aspect-[4/4.35] max-w-[620px] lg:ml-auto will-change-transform"
            >
              {!imgError ? (
                <motion.img
                  src={about.imageSrc}
                  alt={about.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{ y: innerImageY, scale: innerImageScale }}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EAF1F3] to-[#D4E2E7] p-8 text-center">
                  <span className="text-sm font-medium text-[var(--brand-heading)]">
                    {about.imageAlt}
                  </span>
                </div>
              )}
              {/* Soft upper-left veil ensuring strong contrast where headline overlaps on desktop */}
              <div
                className="hidden lg:block absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/55 via-white/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

