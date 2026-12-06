import { useRef, useState } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import type { TechColumnItem, TechnologyConfig, TechVisualSlot } from '../types/template';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useMediaQuery,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface TechnologySectionProps {
  technology: TechnologyConfig;
}

function EngineeringSchematic({ variant, alt }: { variant: 'drivetrain' | 'generator'; alt: string }) {
  if (variant === 'drivetrain') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full relative overflow-hidden bg-gradient-to-br from-[#D7DCE0] via-[#A9B3BC] to-[#5C6770] flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id="steelOuter" x1="0" y1="0" x2="360" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFF3F6" />
              <stop offset="45%" stopColor="#9DA7B0" />
              <stop offset="100%" stopColor="#3F4952" />
            </linearGradient>
            <linearGradient id="steelInner" x1="60" y1="80" x2="300" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A555E" />
              <stop offset="50%" stopColor="#C8D0D7" />
              <stop offset="100%" stopColor="#2A3238" />
            </linearGradient>
            <radialGradient id="hubGlow" cx="50%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#8E98A2" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2B343B" stopOpacity="0.65" />
            </radialGradient>
          </defs>

          <rect width="360" height="440" fill="url(#steelOuter)" />
          <rect width="360" height="440" fill="url(#hubGlow)" />

          {/* Structural chassis rails */}
          <rect x="28" y="34" width="304" height="372" rx="14" stroke="#F4F7F9" strokeOpacity="0.28" strokeWidth="1.5" />
          <line x1="180" y1="20" x2="180" y2="420" stroke="#2D373F" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="20" y1="220" x2="340" y2="220" stroke="#2D373F" strokeOpacity="0.22" strokeWidth="1" />

          {/* Outer planetary housing */}
          <circle cx="180" cy="220" r="142" fill="url(#steelInner)" stroke="#E8EDF1" strokeOpacity="0.5" strokeWidth="2.5" />
          <circle cx="180" cy="220" r="118" fill="#525D66" fillOpacity="0.55" stroke="#DCE3E8" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="10 6" />
          <circle cx="180" cy="220" r="96" fill="url(#steelOuter)" stroke="#2E373E" strokeOpacity="0.4" strokeWidth="2" />

          {/* Precision planetary satellite bearings */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 180 + Math.cos(rad) * 70;
            const cy = 220 + Math.sin(rad) * 70;
            return (
              <g key={deg}>
                <circle cx={cx} cy={cy} r="22" fill="#7D8892" stroke="#EEF2F5" strokeOpacity="0.7" strokeWidth="2" />
                <circle cx={cx} cy={cy} r="11" fill="#3B454D" stroke="#CFD7DD" strokeOpacity="0.55" strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r="4" fill="#E8EEF2" />
              </g>
            );
          })}

          {/* Central drive shaft & rotor hub */}
          <circle cx="180" cy="220" r="40" fill="#353F47" stroke="#F0F4F7" strokeOpacity="0.75" strokeWidth="3" />
          <circle cx="180" cy="220" r="24" fill="#9CA6AF" stroke="#2A3238" strokeWidth="2" />
          <circle cx="180" cy="220" r="10" fill="#232B30" />

          {/* Machined mounting bolts along upper & lower flanges */}
          {[72, 116, 160, 200, 244, 288].map((x) => (
            <g key={x}>
              <circle cx={x} cy="56" r="5" fill="#4C5760" stroke="#E8EDF1" strokeOpacity="0.65" strokeWidth="1.2" />
              <circle cx={x} cy="384" r="5" fill="#4C5760" stroke="#E8EDF1" strokeOpacity="0.65" strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full relative overflow-hidden bg-gradient-to-br from-[#C8DAE6] via-[#89A8BC] to-[#4A6B80] flex items-center justify-center"
    >
      <svg
        viewBox="0 0 360 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
      >
        <defs>
          <linearGradient id="genBg" x1="0" y1="0" x2="360" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDEAF2" />
            <stop offset="50%" stopColor="#8CA9BD" />
            <stop offset="100%" stopColor="#3B5B70" />
          </linearGradient>
          <linearGradient id="genBody" x1="40" y1="100" x2="320" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1F6FA" />
            <stop offset="55%" stopColor="#9AB4C6" />
            <stop offset="100%" stopColor="#2F4D60" />
          </linearGradient>
        </defs>

        <rect width="360" height="440" fill="url(#genBg)" />

        {/* Architectural perspective bay grid */}
        {[80, 140, 200, 260, 320, 380].map((y) => (
          <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
        ))}
        {[60, 120, 180, 240, 300].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="440" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
        ))}

        {/* Direct-drive generator cylindrical nacelle housing */}
        <ellipse cx="192" cy="218" rx="134" ry="134" fill="url(#genBody)" stroke="#F4F9FC" strokeOpacity="0.7" strokeWidth="2.5" />
        <ellipse cx="174" cy="222" rx="112" ry="112" fill="#5A7A8F" fillOpacity="0.52" stroke="#E4F0F7" strokeOpacity="0.65" strokeWidth="2" />

        {/* Stator cooling fins arranged radially */}
        {Array.from({ length: 24 }).map((_, index) => {
          const angle = (index * 15 * Math.PI) / 180;
          const x1 = 174 + Math.cos(angle) * 62;
          const y1 = 222 + Math.sin(angle) * 62;
          const x2 = 174 + Math.cos(angle) * 102;
          const y2 = 222 + Math.sin(angle) * 102;
          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#EBF4F9"
              strokeOpacity="0.58"
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}

        {/* Rotor core */}
        <circle cx="174" cy="222" r="54" fill="#325063" stroke="#E5F1F8" strokeOpacity="0.8" strokeWidth="2.5" />
        <circle cx="174" cy="222" r="32" fill="#A6C0D1" stroke="#284354" strokeWidth="2" />
        <circle cx="174" cy="222" r="14" fill="#1F3645" />

        {/* Base mounting plinth */}
        <path
          d="M54 374H306L288 338H72L54 374Z"
          fill="#2D4A5C"
          fillOpacity="0.65"
          stroke="#DCEBF4"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

function TechVisualCard({
  visual,
  scrollProgress,
  parallaxActive,
}: {
  visual: TechVisualSlot;
  scrollProgress: MotionValue<number>;
  parallaxActive: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const innerY = useParallaxPercent(scrollProgress, ['-5%', '5%'], parallaxActive);
  const innerScale = useTransform(
    scrollProgress,
    [0, 1],
    parallaxActive ? [1.09, 1.01] : [1, 1],
  );

  return (
    <div className="rounded-[18px] overflow-hidden shadow-[0_20px_48px_-20px_rgba(20,52,64,0.22)] bg-[#DCE4E8] aspect-[4/4.6] w-full">
      <motion.div
        style={{ y: innerY, scale: innerScale }}
        className="w-full h-full will-change-transform"
      >
        {visual.kind === 'image' && !imgError ? (
          <img
            src={visual.src}
            alt={visual.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : visual.kind === 'schematic' ? (
          <EngineeringSchematic variant={visual.variant} alt={visual.alt} />
        ) : (
          <EngineeringSchematic variant="drivetrain" alt={visual.alt} />
        )}
      </motion.div>
    </div>
  );
}

function TechTextCard({ column }: { column: TechColumnItem }) {
  const surfaceClass =
    column.textTone === 'warm'
      ? 'bg-[#F8F4EA]/90 text-[var(--ink-secondary)]'
      : column.textTone === 'strong'
        ? 'bg-white/95 text-[var(--ink-primary)]'
        : 'bg-[#F6F8F8]/95 text-[var(--ink-secondary)]';

  const textClass =
    column.textTone === 'strong'
      ? 'text-[16px] md:text-[17px] leading-[1.48] font-bold text-[var(--ink-primary)]'
      : 'text-[13px] md:text-[13.5px] leading-[1.68] text-[var(--ink-secondary)]';

  return (
    <div
      className={`rounded-[18px] p-6 md:p-7 shadow-[0_14px_34px_-18px_rgba(24,52,64,0.14)] border border-black/[0.04] ${surfaceClass}`}
    >
      <p className={textClass}>{column.text}</p>
    </div>
  );
}

export function TechnologySection({ technology }: TechnologySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isMultiColumn = useMediaQuery('(min-width: 768px)');

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    sectionRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;
  const columnParallaxActive = parallaxActive && isMultiColumn;

  // Staggered diagonal column travel: guides the eye diagonally down-right while scrolling
  const col0Y = useParallaxOffset(smoothProgress, [10, -22], columnParallaxActive);
  const col1Y = useParallaxOffset(smoothProgress, [46, -34], columnParallaxActive);
  const col2Y = useParallaxOffset(smoothProgress, [76, -14], columnParallaxActive);
  const columnOffsets = [col0Y, col1Y, col2Y];

  return (
    <section
      ref={sectionRef}
      id={technology.id}
      className="relative tech-ambient-bg py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 md:px-10">
        <h2 className="text-[clamp(2.15rem,3.6vw,3.25rem)] font-extrabold leading-[1.09] tracking-[-0.025em] text-[var(--brand-heading)] max-w-[600px] [text-wrap:balance]">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="block"
          >
            {technology.headlineLines[0]}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
            className="block"
          >
            {technology.headlineLines[1]}
          </motion.span>
        </h2>

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {technology.columns.map((column, index) => (
            <motion.div
              key={column.id}
              style={{ y: columnOffsets[index] }}
              className="will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="flex flex-col gap-6"
              >
                {column.layout === 'text-top' ? (
                  <>
                    <TechTextCard column={column} />
                    <TechVisualCard
                      visual={column.visual}
                      scrollProgress={smoothProgress}
                      parallaxActive={parallaxActive}
                    />
                  </>
                ) : (
                  <>
                    <TechVisualCard
                      visual={column.visual}
                      scrollProgress={smoothProgress}
                      parallaxActive={parallaxActive}
                    />
                    <TechTextCard column={column} />
                  </>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

