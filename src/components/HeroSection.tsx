import { useRef, useState } from 'react';
import { ArrowDown, Instagram } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import type { BrandConfig, HeroConfig } from '../types/template';
import {
  EASE_EDITORIAL,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface HeroSectionProps {
  hero: HeroConfig;
  brand: BrandConfig;
  onOpenContact: () => void;
}

export function HeroSection({ hero, brand, onOpenContact }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start start', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  // Multi-plane parallax depth: background plane moves slower & zooms softly
  const bgY = useParallaxPercent(smoothProgress, ['0%', '18%'], parallaxActive);
  const bgScale = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [1.04, 1.15] : [1.01, 1.01],
  );

  // Scrim subtly deepens on scroll exit for a seamless handoff to the light section below
  const scrimOpacity = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [0.92, 1] : [1, 1],
  );

  // Midground/foreground typography plane glides at differential speed
  const contentY = useParallaxOffset(smoothProgress, [0, 84], parallaxActive);
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.72, 1],
    parallaxActive ? [1, 0.55, 0.08] : [1, 1, 1],
  );
  const contentScale = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [1, 0.965] : [1, 1],
  );

  // Bottom action controls lag subtly behind the headline plane
  const controlsY = useParallaxOffset(smoothProgress, [0, 40], parallaxActive);
  const controlsOpacity = useTransform(
    smoothProgress,
    [0, 0.65, 1],
    parallaxActive ? [1, 0.45, 0.05] : [1, 1, 1],
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[660px] lg:min-h-[760px] h-[90vh] max-h-[920px] w-full overflow-hidden flex flex-col justify-between bg-[#5E676E]"
    >
      {/* Full-bleed atmospheric background photograph with GPU-composited scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden={imgError ? true : undefined}
      >
        {!imgError ? (
          <img
            src={hero.backgroundImage}
            alt={hero.backgroundAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            className="w-full h-full bg-gradient-to-b from-[#6B737B] via-[#8E7C71] to-[#3B3A39]"
            aria-hidden="true"
          />
        )}
      </motion.div>

      {/* Measured contrast scrim for crisp typography legibility */}
      <motion.div
        style={{ opacity: scrimOpacity }}
        className="absolute inset-0 bg-gradient-to-r from-[#232D35]/52 via-[#2B333A]/24 to-[#1F272D]/18 pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        style={{ opacity: scrimOpacity }}
        className="absolute inset-0 bg-gradient-to-t from-[#192127]/45 via-transparent to-[#1B242B]/22 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top spacer to clear header lockup */}
      <div className="h-24 md:h-28 shrink-0" aria-hidden="true" />

      {/* Center-left hero typography block with depth parallax & masked line reveal */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 max-w-[1140px] w-full mx-auto px-6 md:px-10 my-auto will-change-transform"
      >
        <div className="max-w-[660px]">
          <h1 className="text-[clamp(2.65rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white [text-wrap:balance]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
              >
                {hero.headlineLines[0]}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
              >
                {hero.headlineLines[1]}
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE_EDITORIAL }}
            className="mt-6 max-w-[390px] text-[14.5px] md:text-[15.5px] leading-[1.6] text-white/90 font-normal"
          >
            {hero.subtitle}
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom action controls row */}
      <motion.div
        style={{ y: controlsY, opacity: controlsOpacity }}
        className="relative z-10 max-w-[1140px] w-full mx-auto px-6 md:px-10 pb-10 md:pb-12 pt-8 will-change-transform"
      >
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.36, ease: EASE_EDITORIAL }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={brand.instagramUrl}
              onClick={(e) => {
                if (brand.instagramUrl === '#contact') {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              aria-label={brand.instagramLabel}
              className="w-11 h-11 rounded-full bg-white/16 hover:bg-white/26 border border-white/22 backdrop-blur-sm text-white flex items-center justify-center transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.75} />
            </a>

            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[11.5px] font-semibold tracking-[0.09em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_20px_rgba(20,58,70,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {hero.primaryCtaLabel}
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-white/24 hover:bg-white/34 border border-white/24 backdrop-blur-sm text-white text-[11.5px] font-semibold tracking-[0.09em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {hero.secondaryCtaLabel}
            </button>
          </div>

          <motion.a
            href={hero.scrollTargetHref}
            aria-label="Scroll to next section"
            whileHover={parallaxActive ? { y: 3 } : undefined}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="w-11 h-11 rounded-full bg-white/16 hover:bg-white/26 border border-white/22 backdrop-blur-sm text-white flex items-center justify-center transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

