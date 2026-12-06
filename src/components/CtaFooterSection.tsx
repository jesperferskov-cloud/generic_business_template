import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Check, Instagram, Linkedin, Youtube } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import type {
  BrandConfig,
  ContactConfig,
  CtaConfig,
  FooterConfig,
  LegalDocument,
  SocialLinkItem,
} from '../types/template';
import { BrandMark } from './BrandMark';
import {
  EASE_EDITORIAL,
  REVEAL_VIEWPORT,
  useMediaQuery,
  useParallaxOffset,
  useParallaxPercent,
  useSmoothedSectionScroll,
} from './ScrollMotion';

interface CtaFooterSectionProps {
  cta: CtaConfig;
  brand: BrandConfig;
  contact: ContactConfig;
  footer: FooterConfig;
  onOpenContact: () => void;
  onSelectLegalDoc: (doc: LegalDocument) => void;
}

function SocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className="w-4 h-4" strokeWidth={1.75} />;
    case 'instagram':
      return <Instagram className="w-4 h-4" strokeWidth={1.75} />;
    case 'youtube':
      return <Youtube className="w-4 h-4" strokeWidth={1.75} />;
  }
}

export function CtaFooterSection({
  cta,
  brand,
  contact,
  footer,
  onOpenContact,
  onSelectLegalDoc,
}: CtaFooterSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const { smoothProgress, prefersReducedMotion } = useSmoothedSectionScroll(
    bannerRef,
    ['start end', 'end start'],
  );

  const parallaxActive = !prefersReducedMotion;

  // Background dusk photograph glides smoothly inside the full-bleed banner
  const bgY = useParallaxPercent(smoothProgress, ['-9%', '9%'], parallaxActive);
  const bgScale = useTransform(
    smoothProgress,
    [0, 1],
    parallaxActive ? [1.14, 1.05] : [1.03, 1.03],
  );

  // Banner copy floats gently as you approach the CTA
  const bannerContentY = useParallaxOffset(smoothProgress, [20, -14], parallaxActive);

  // Overhanging contact card lifts cleanly over the lower seam into the footer canvas
  const contactCardY = useParallaxOffset(
    smoothProgress,
    isDesktop ? [40, -16] : [18, -8],
    parallaxActive,
  );

  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer id="contact" className="relative bg-[var(--surface-footer-base)]">
      {/* Full-bleed golden-dusk CTA banner */}
      <div
        ref={bannerRef}
        className="relative min-h-[500px] lg:min-h-[560px] w-full overflow-hidden flex flex-col justify-between bg-[#5A5046]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
          aria-hidden={imgError ? true : undefined}
        >
          {!imgError ? (
            <img
              src={cta.backgroundImage}
              alt={cta.backgroundAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-bottom saturate-[1.08] sepia-[0.14]"
            />
          ) : (
            <div
              className="w-full h-full bg-gradient-to-b from-[#9E8B73] via-[#836C54] to-[#41352B]"
              aria-hidden="true"
            />
          )}
        </motion.div>

        {/* Warm dusk scrim for clean readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#3D3127]/56 via-[#4A3B2E]/34 to-[#2E251E]/38 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#261E18]/65 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          style={{ y: bannerContentY }}
          className="relative z-10 max-w-[1140px] w-full mx-auto px-6 md:px-10 pt-20 md:pt-24 pb-36 md:pb-44 will-change-transform"
        >
          <div className="max-w-[580px]">
            <h2 className="text-[clamp(2.5rem,5vw,4.15rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white [text-wrap:balance]">
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                className="block"
              >
                {cta.headlineLines[0]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
                className="block"
              >
                {cta.headlineLines[1]}
              </motion.span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE_EDITORIAL }}
              className="mt-5 text-[14.5px] md:text-[15px] text-white/90 leading-relaxed"
            >
              {cta.subtitle}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE_EDITORIAL }}
            className="mt-9 flex flex-wrap items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[11.5px] font-semibold tracking-[0.09em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_24px_rgba(18,52,64,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {cta.ctaLabel}
            </button>

            <div className="flex items-center gap-3">
              <a
                href={brand.instagramUrl}
                onClick={(e) => {
                  if (brand.instagramUrl === '#contact') {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                aria-label={brand.instagramLabel}
                className="w-11 h-11 rounded-full bg-white/18 hover:bg-white/28 border border-white/22 backdrop-blur-sm text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <motion.button
                type="button"
                onClick={handleScrollTop}
                aria-label="Scroll back to top"
                whileHover={parallaxActive ? { y: -3 } : undefined}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                className="w-11 h-11 rounded-full bg-white/18 hover:bg-white/28 border border-white/22 backdrop-blur-sm text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Overlapping Floating Dark Teal Contact Card */}
      <motion.div
        style={{ y: contactCardY }}
        className="relative z-20 max-w-[1140px] mx-auto px-6 md:px-10 -mt-20 md:-mt-24 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="rounded-[20px] bg-[var(--brand-primary)] text-white px-8 py-10 md:px-14 md:py-12 shadow-[0_24px_54px_-18px_rgba(16,48,60,0.42)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-6">
              <BrandMark brand={brand} />
            </div>

            <div className="md:col-span-6 flex flex-col gap-5">
              <div>
                <p className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/60">
                  {contact.addressLabel}
                </p>
                <p className="mt-1 text-[14.5px] font-medium text-white">
                  {contact.address}
                </p>
              </div>

              <div>
                <p className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/60">
                  {contact.emailLabel}
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-block text-[14.5px] font-medium text-white hover:underline underline-offset-4"
                >
                  {contact.email}
                </a>
              </div>

              <div>
                <p className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/60">
                  {contact.phoneLabel}
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="mt-1 inline-block text-[14.5px] font-medium text-white hover:underline underline-offset-4 tabular-nums"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Best-Practice Structured Corporate Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        className="max-w-[1140px] mx-auto px-6 md:px-10 pt-14 md:pt-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Positioning Summary & Social Links */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[12px] font-bold tracking-[0.12em] uppercase text-[var(--brand-heading)]">
                {brand.name}
              </p>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#3B4E59] max-w-[300px]">
                {footer.summary}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {footer.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  onClick={(e) => {
                    if (social.href === '#contact') {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/80 hover:bg-[var(--brand-primary)] border border-[#CFD7DC] hover:border-[var(--brand-primary)] text-[var(--brand-heading)] hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Semantic Navigation Columns */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            {footer.linkGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-[12px] font-bold tracking-[0.12em] uppercase text-[var(--brand-heading)]">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          if (link.action === 'contact') {
                            e.preventDefault();
                            onOpenContact();
                          }
                        }}
                        className="text-[14px] text-[#354954] hover:text-[var(--brand-heading)] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Quarterly Updates Form */}
          <div className="md:col-span-4">
            <h3 className="text-[12px] font-bold tracking-[0.12em] uppercase text-[var(--brand-heading)]">
              {footer.newsletter.heading}
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#3B4E59]">
              {footer.newsletter.description}
            </p>

            {newsletterSubscribed ? (
              <div
                role="status"
                className="mt-4 flex items-center gap-2.5 rounded-2xl bg-white/85 border border-[#CFD7DC] px-4 py-3 text-[13.5px] font-medium text-[var(--brand-heading)]"
              >
                <span className="w-6 h-6 rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span>{footer.newsletter.successMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-4" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder={footer.newsletter.placeholder}
                    className="min-w-0 flex-1 h-11 px-4 rounded-full bg-white/90 border border-[#CBD4DA] text-[13.5px] text-[var(--ink-primary)] placeholder:text-[#6E808A] focus:outline-none focus:border-[var(--brand-primary)] focus:bg-white transition-colors"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-[11.5px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-heading)] focus-visible:ring-offset-2"
                  >
                    <span>{footer.newsletter.submitLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
                {newsletterError && (
                  <p role="alert" className="mt-2 text-[12.5px] font-medium text-[#B42318]">
                    {newsletterError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Legal & Utility Bottom Bar */}
        <div className="border-t border-[#CFD7DC] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#4A5E69]">
          <p className="tabular-nums">
            © {currentYear} {brand.name}. {footer.copyrightNotice}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legalDocuments.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onSelectLegalDoc(doc)}
                className="text-[#4A5E69] hover:text-[var(--brand-heading)] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                {doc.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-1.5 text-[var(--brand-heading)] font-medium hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
