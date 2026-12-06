import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import type { BenefitsConfig } from '../types/template';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface BenefitsSectionProps {
  benefits: BenefitsConfig;
}

export function BenefitsSection({ benefits }: BenefitsSectionProps) {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  const bgY = useParallaxPercent(smoothProgress, ['-8%', '8%'], parallaxActive);
  const bgScale = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [1.14, 1.07] : [1, 1],
  );
  const headlineY = useParallaxOffset(smoothProgress, [22, -16], parallaxActive);

  return (
    <section
      ref={sectionRef}
      id={benefits.id}
      className="relative min-h-[600px] lg:min-h-[680px] w-full overflow-hidden flex flex-col justify-between py-20 md:py-24 bg-[#C4D0D6]"
    >
      {/* Full-bleed arid valley wind farm background with gentle vertical parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden={imgError ? true : undefined}
      >
        {!imgError ? (
          <img
            src={benefits.backgroundImage}
            alt={benefits.backgroundAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            className="w-full h-full bg-gradient-to-b from-[#CBD6DC] via-[#D8CFC3] to-[#B7A691]"
            aria-hidden="true"
          />
        )}
      </motion.div>

      {/* Subtle atmospheric veil preserving crisp deep-teal heading contrast over the sky */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#DCE5EA]/65 via-transparent to-[#2D261F]/22 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1140px] w-full mx-auto px-6 md:px-10 flex flex-col justify-between flex-1 gap-16 md:gap-24">
        {/* Upper-left headline block */}
        <motion.div
          style={{ y: headlineY }}
          className="max-w-[520px] will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
          >
            <h2 className="text-[clamp(2.25rem,3.8vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--brand-heading)] [text-wrap:balance]">
              <span className="block">{benefits.headlineLines[0]}</span>
              <span className="block">{benefits.headlineLines[1]}</span>
            </h2>
            <p className="mt-4 text-[13.5px] md:text-[14px] leading-relaxed text-[#38535E] font-medium">
              {benefits.subtitle}
            </p>
          </motion.div>
        </motion.div>

        {/* Lower-left stacked benefit checklist fading softly in on scroll */}
        <ul className="flex flex-col gap-3.5 max-w-[440px]">
          {benefits.items.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -22, y: 14 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: 0.65,
                delay: 0.08 + index * 0.11,
                ease: EASE_EDITORIAL,
              }}
              className="flex items-center gap-3.5"
            >
              <motion.span
                initial={{ scale: 0.72, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.5,
                  delay: 0.06 + index * 0.11,
                  ease: EASE_EDITORIAL,
                }}
                className="w-10 h-10 rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(20,58,70,0.28)]"
                aria-hidden="true"
              >
                <Check className="w-4 h-4" strokeWidth={2.4} />
              </motion.span>
              <span className="inline-flex items-center min-h-10 px-5 py-2 rounded-full bg-white/64 backdrop-blur-sm border border-white/45 text-[13.5px] font-medium text-[#1D353F] shadow-[0_4px_14px_rgba(24,42,50,0.08)]">
                {item.text}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

