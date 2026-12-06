import { useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import type { StoriesConfig } from '../types/template';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface StoriesCarouselSectionProps {
  stories: StoriesConfig;
}

export function StoriesCarouselSection({ stories }: StoriesCarouselSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  // Horizontal track glides in subtly from the right as the section enters the viewport
  const trackEntranceX = useTransform(
    smoothProgress,
    [0, 0.42, 1],
    parallaxActive ? [48, 0, -14] : [0, 0, 0],
  );

  // Subtle vertical parallax inside the wide case-study photo frame
  const photoY = useParallaxPercent(smoothProgress, ['-5%', '5%'], parallaxActive);

  const total = stories.items.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      ref={sectionRef}
      id={stories.id}
      className="relative bg-[var(--surface-subtle)] py-24 md:py-28 overflow-hidden"
    >
      {/* Header row with title + circular arrow controls */}
      <div className="max-w-[1140px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="text-[clamp(2.15rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[var(--brand-heading)]"
          >
            {stories.headline}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
            className="flex items-center gap-3 shrink-0"
          >
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              whileHover={parallaxActive ? { scale: 1.05 } : undefined}
              whileTap={parallaxActive ? { scale: 0.94 } : undefined}
              transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
              className="w-11 h-11 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-[0_8px_18px_rgba(24,72,86,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-heading)] focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            </motion.button>
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              whileHover={parallaxActive ? { scale: 1.05 } : undefined}
              whileTap={parallaxActive ? { scale: 0.94 } : undefined}
              transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
              className="w-11 h-11 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-[0_8px_18px_rgba(24,72,86,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-heading)] focus-visible:ring-offset-2"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Horizontal indented carousel track extending to the right edge */}
      <motion.div
        style={{ x: trackEntranceX }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="mt-10 md:mt-12 pl-6 md:pl-10 lg:pl-[max(2.5rem,calc((100vw-1140px)/2+11rem))] will-change-transform touch-pan-y"
      >
        <div
          className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `translateX(calc(-${activeIndex} * (min(880px, 84vw) + 1.5rem)))`,
          }}
        >
          {stories.items.map((story, index) => {
            const hasError = failedImages[story.id];
            const isActive = index === activeIndex;
            return (
              <motion.article
                key={story.id}
                animate={
                  parallaxActive
                    ? {
                        scale: isActive ? 1 : 0.975,
                        opacity: isActive ? 1 : 0.8,
                      }
                    : undefined
                }
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="shrink-0 w-[84vw] max-w-[880px] origin-left will-change-transform"
              >
                {/* Wide featured image card */}
                <div className="relative rounded-[20px] overflow-hidden shadow-[0_24px_54px_-22px_rgba(18,46,58,0.34)] aspect-[16/8.6] bg-[#214554]">
                  {!hasError ? (
                    <motion.img
                      src={story.imageSrc}
                      alt={story.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(story.id)}
                      style={{ y: photoY, scale: parallaxActive ? 1.09 : 1 }}
                      className="w-full h-full object-cover object-center will-change-transform"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#235466] to-[#132E3A]" />
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0D212B]/80 via-[#0D212B]/18 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <h3 className="text-[20px] md:text-[24px] font-bold tracking-[-0.015em] text-white leading-snug">
                      {story.title}
                    </h3>
                  </div>
                </div>

                {/* 2-box Location + Key Impact metadata strip */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-4 rounded-[16px] bg-[var(--surface-card)] p-5 md:p-6">
                    <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {story.locationLabel}
                    </p>
                    <p className="mt-2 text-[14.5px] font-semibold text-[var(--brand-heading)]">
                      {story.locationValue}
                    </p>
                  </div>

                  <div className="md:col-span-8 rounded-[16px] bg-[var(--surface-card)] p-5 md:p-6">
                    <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {story.impactLabel}
                    </p>
                    <ul className="mt-2.5 flex flex-col gap-1.5">
                      {story.impacts.map((impact) => (
                        <li
                          key={impact}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#223943] tabular-nums"
                        >
                          <ArrowRight
                            className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0 mt-1"
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

