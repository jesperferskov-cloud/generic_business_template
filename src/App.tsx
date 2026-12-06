import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { siteConfig } from './config/siteConfig';
import type { LegalDocument, SiteTemplateConfig } from './types/template';
import { NavigationDrawer } from './components/NavigationDrawer';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TechnologySection } from './components/TechnologySection';
import { BenefitsSection } from './components/BenefitsSection';
import { StoriesCarouselSection } from './components/StoriesCarouselSection';
import { CtaFooterSection } from './components/CtaFooterSection';
import { ContactModal } from './components/ContactModal';
import { LegalModal } from './components/LegalModal';

interface AppProps {
  config?: SiteTemplateConfig;
}

export default function App({ config = siteConfig }: AppProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocument | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <NavigationDrawer
        brand={config.brand}
        items={config.navigation}
        isOpen={isNavOpen}
        onOpen={() => setIsNavOpen(true)}
        onClose={() => setIsNavOpen(false)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <main>
        <HeroSection
          hero={config.hero}
          brand={config.brand}
          onOpenContact={() => setIsContactOpen(true)}
        />
        <AboutSection about={config.about} />
        <SolutionsSection solutions={config.solutions} />
        <TechnologySection technology={config.technology} />
        <BenefitsSection benefits={config.benefits} />
        <StoriesCarouselSection stories={config.stories} />
      </main>

      <CtaFooterSection
        cta={config.cta}
        brand={config.brand}
        contact={config.contact}
        footer={config.footer}
        onOpenContact={() => setIsContactOpen(true)}
        onSelectLegalDoc={(doc) => setActiveLegalDoc(doc)}
      />

      <ContactModal
        isOpen={isContactOpen}
        contact={config.contact}
        onClose={() => setIsContactOpen(false)}
      />

      <LegalModal
        document={activeLegalDoc}
        brandName={config.brand.name}
        onClose={() => setActiveLegalDoc(null)}
      />
      </div>
    </MotionConfig>
  );
}
