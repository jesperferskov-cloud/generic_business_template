export interface BrandConfig {
  name: string;
  descriptor: string;
  instagramUrl: string;
  instagramLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroConfig {
  headlineLines: [string, string];
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  backgroundImage: string;
  backgroundAlt: string;
  scrollTargetHref: string;
}

export interface AboutConfig {
  id: string;
  eyebrow: string;
  headline: string;
  bodyParagraph: string;
  missionStatement: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SolutionItem {
  id: string;
  label: string;
  title: string;
  description: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export interface SolutionsConfig {
  id: string;
  headingAccentLine: string;
  headingMainLines: [string, string];
  items: SolutionItem[];
}

export type TechVisualSlot =
  | {
      kind: 'image';
      src: string;
      alt: string;
    }
  | {
      kind: 'schematic';
      variant: 'drivetrain' | 'generator';
      alt: string;
    };

export interface TechColumnItem {
  id: string;
  layout: 'text-top' | 'visual-top';
  textTone: 'strong' | 'body' | 'warm';
  text: string;
  visual: TechVisualSlot;
}

export interface TechnologyConfig {
  id: string;
  headlineLines: [string, string];
  columns: [TechColumnItem, TechColumnItem, TechColumnItem];
}

export interface BenefitItem {
  id: string;
  text: string;
}

export interface BenefitsConfig {
  id: string;
  headlineLines: [string, string];
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  items: BenefitItem[];
}

export interface CaseStudyItem {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  locationLabel: string;
  locationValue: string;
  impactLabel: string;
  impacts: string[];
}

export interface StoriesConfig {
  id: string;
  headline: string;
  items: CaseStudyItem[];
}

export interface CtaConfig {
  id: string;
  headlineLines: [string, string];
  subtitle: string;
  ctaLabel: string;
  backgroundImage: string;
  backgroundAlt: string;
}

export interface ContactConfig {
  addressLabel: string;
  address: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  modalTitle: string;
  modalSubtitle: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
  action?: 'contact';
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLinkItem[];
}

export interface SocialLinkItem {
  platform: 'linkedin' | 'instagram' | 'youtube';
  label: string;
  href: string;
}

export interface LegalDocument {
  id: string;
  label: string;
  updatedAt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface FooterNewsletterConfig {
  heading: string;
  description: string;
  placeholder: string;
  submitLabel: string;
  successMessage: string;
}

export interface FooterConfig {
  summary: string;
  linkGroups: FooterLinkGroup[];
  newsletter: FooterNewsletterConfig;
  socialLinks: SocialLinkItem[];
  legalDocuments: LegalDocument[];
  copyrightNotice: string;
}

export interface SiteTemplateConfig {
  brand: BrandConfig;
  navigation: NavItem[];
  hero: HeroConfig;
  about: AboutConfig;
  solutions: SolutionsConfig;
  technology: TechnologyConfig;
  benefits: BenefitsConfig;
  stories: StoriesConfig;
  cta: CtaConfig;
  contact: ContactConfig;
  footer: FooterConfig;
}
