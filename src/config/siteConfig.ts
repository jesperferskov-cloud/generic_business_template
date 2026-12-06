import type { SiteTemplateConfig } from '../types/template';

/**
 * Central content & asset configuration.
 * Replace values in this object to adapt the template to any brand or industry.
 */
export const siteConfig: SiteTemplateConfig = {
  brand: {
    name: 'AeroVibe',
    descriptor: 'ENERGY SOLUTIONS',
    instagramUrl: '#contact',
    instagramLabel: 'Visit social profile',
  },
  navigation: [
    { label: 'About Us', href: '#about' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Technology', href: '#technology' },
    { label: 'Benefits', href: '#benefits' },
    { label: 'Success Stories', href: '#stories' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    headlineLines: ['Harness the Power', 'of the Wind'],
    subtitle:
      'Leading the way in clean, renewable energy with cutting-edge wind turbine technology',
    primaryCtaLabel: 'OUR SOLUTIONS',
    primaryCtaHref: '#solutions',
    secondaryCtaLabel: 'GET IN TOUCH',
    backgroundImage: '/src/assets/images/hero_wind_dusk_1796584908948.jpg',
    backgroundAlt: 'Three wind turbines overlooking rolling hills at dusk',
    scrollTargetHref: '#about',
  },
  about: {
    id: 'about',
    eyebrow: 'ABOUT US',
    headline: 'Pioneers in Wind Energy',
    bodyParagraph:
      'At AeroVibe, we are committed to transforming the way the world generates power. With decades of experience in wind energy technology, we design and manufacture state-of-the-art wind turbines that deliver clean, sustainable energy.',
    missionStatement:
      'Our mission is to reduce global reliance on fossil fuels and promote a greener, more sustainable future.',
    imageSrc: '/src/assets/images/about_wind_farmland_1796584909671.jpg',
    imageAlt: 'Wind turbines standing across green and warm-earth farmland',
  },
  solutions: {
    id: 'solutions',
    headingAccentLine: 'Innovative',
    headingMainLines: ['Wind Turbine', 'Solutions'],
    items: [
      {
        id: 'onshore',
        label: 'Onshore Wind Turbines',
        title: 'Onshore Wind Turbines',
        description:
          'Efficient and adaptable, our onshore turbines are optimized for a wide range of landscapes, from plains to hills.',
        backgroundImage: '/src/assets/images/solutions_green_hills_1796584910373.jpg',
        backgroundAlt: 'Onshore wind turbine overlooking lush green rolling hills',
      },
      {
        id: 'offshore',
        label: 'Offshore Wind Turbines',
        title: 'Offshore Wind Turbines',
        description:
          'Engineered for marine environments with reinforced foundations and high-output rotors that capture steady coastal winds.',
        backgroundImage: '/src/assets/images/stories_offshore_array_1796584913120.jpg',
        backgroundAlt: 'Offshore wind turbine array standing in calm coastal waters',
      },
      {
        id: 'hybrid',
        label: 'Hybrid Wind Systems',
        title: 'Hybrid Wind Systems',
        description:
          'Integrated wind generation paired with grid-scale battery storage to ensure balanced, reliable output around the clock.',
        backgroundImage: '/src/assets/images/benefits_valley_array_1796584912161.jpg',
        backgroundAlt: 'Hybrid wind installation extending across an open valley',
      },
    ],
  },
  technology: {
    id: 'technology',
    headlineLines: ['Revolutionizing Wind', 'Power Technology'],
    columns: [
      {
        id: 'engineering',
        layout: 'text-top',
        textTone: 'strong',
        text: 'Cutting-edge engineering and innovation driving the future of wind energy.',
        visual: {
          kind: 'image',
          src: '/src/assets/images/tech_nacelle_hub_1796584912457.jpg',
          alt: 'Close-up mechanical engineering view of a wind turbine rotor hub',
        },
      },
      {
        id: 'core-systems',
        layout: 'visual-top',
        textTone: 'body',
        text: 'At the core of our turbines is precision-built technology that maximizes efficiency and durability. Our advanced blade designs, modular power systems, and automated condition monitoring ensure that every turbine delivers optimal performance.',
        visual: {
          kind: 'schematic',
          variant: 'drivetrain',
          alt: 'Precision metallic drivetrain and planetary gearbox cross-section',
        },
      },
      {
        id: 'research',
        layout: 'text-top',
        textTone: 'warm',
        text: 'Our R&D team is constantly innovating to push the boundaries of wind energy. From noise-reducing aerodynamics to predictive maintenance diagnostics, we are engineering the next generation of clean infrastructure.',
        visual: {
          kind: 'schematic',
          variant: 'generator',
          alt: 'High-output direct-drive generator assembly technical diagram',
        },
      },
    ],
  },
  benefits: {
    id: 'benefits',
    headlineLines: ['The Power', 'of Wind Energy'],
    subtitle: 'Why wind energy is the future of sustainable power generation',
    backgroundImage: '/src/assets/images/benefits_valley_array_1796584912161.jpg',
    backgroundAlt: 'Long line of wind turbines spanning an arid desert valley',
    items: [
      { id: 'renewable', text: '100% renewable and clean energy' },
      { id: 'cost', text: 'Cost-effective over the long term' },
      { id: 'scale', text: 'From small communities to large cities' },
      { id: 'carbon', text: 'Reduces carbon emissions significantly' },
    ],
  },
  stories: {
    id: 'stories',
    headline: 'Success Stories',
    items: [
      {
        id: 'north-sea',
        title: 'Offshore Wind Farm in the North Sea',
        imageSrc: '/src/assets/images/stories_offshore_array_1796584913120.jpg',
        imageAlt: 'Offshore wind turbines standing in calm North Sea waters at dusk',
        locationLabel: 'Location',
        locationValue: 'North Sea, Europe',
        impactLabel: 'Key Impact',
        impacts: [
          'Annual energy output: 2.5 TWh',
          'Carbon emissions reduced by 1.2 million tons per year',
          'Local job creation: 1,500 during construction, 300 permanent',
        ],
      },
      {
        id: 'highland-ridge',
        title: 'Highland Ridge Onshore Corridor',
        imageSrc: '/src/assets/images/solutions_green_hills_1796584910373.jpg',
        imageAlt: 'Onshore wind turbines positioned along green highland ridges',
        locationLabel: 'Location',
        locationValue: 'Scottish Highlands, UK',
        impactLabel: 'Key Impact',
        impacts: [
          'Annual energy output: 1.4 TWh powering 340,000 homes',
          'Carbon emissions reduced by 680,000 tons per year',
          'Grid stability improved with 98.7% operational availability',
        ],
      },
      {
        id: 'central-plains',
        title: 'Central Plains Hybrid Wind Park',
        imageSrc: '/src/assets/images/about_wind_farmland_1796584909671.jpg',
        imageAlt: 'Wind turbine array integrated alongside regional farmland',
        locationLabel: 'Location',
        locationValue: 'Jutland Region, Denmark',
        impactLabel: 'Key Impact',
        impacts: [
          'Annual energy output: 920 GWh with integrated storage',
          'Carbon emissions reduced by 450,000 tons per year',
          'Co-located agricultural land retained at 97% active use',
        ],
      },
    ],
  },
  cta: {
    id: 'cta',
    headlineLines: ['Ready to Embrace', 'Wind Power?'],
    subtitle: 'Join the renewable energy revolution with AeroVibe',
    ctaLabel: 'GET STARTED TODAY',
    backgroundImage: '/src/assets/images/hero_wind_dusk_1796584908948.jpg',
    backgroundAlt: 'Wind turbines silhouetted against warm dusk sky',
  },
  contact: {
    addressLabel: 'ADDRESS',
    address: '123 Wind Lane, Renewable City, Earth',
    emailLabel: 'EMAIL',
    email: 'info@windworks.com',
    phoneLabel: 'PHONE',
    phone: '+123 456 7890',
    modalTitle: 'Get in Touch',
    modalSubtitle: 'Tell us about your project and our engineering team will respond within one business day.',
  },
  footer: {
    summary:
      'Designing and manufacturing high-efficiency wind turbine infrastructure built for decades of dependable clean power.',
    linkGroups: [
      {
        title: 'Company',
        links: [
          { label: 'About Us', href: '#about' },
          { label: 'Technology', href: '#technology' },
          { label: 'Success Stories', href: '#stories' },
          { label: 'Contact', href: '#contact', action: 'contact' },
        ],
      },
      {
        title: 'Solutions',
        links: [
          { label: 'Onshore Turbines', href: '#solutions' },
          { label: 'Offshore Systems', href: '#solutions' },
          { label: 'Hybrid Wind Parks', href: '#solutions' },
          { label: 'Key Benefits', href: '#benefits' },
        ],
      },
    ],
    newsletter: {
      heading: 'Project Updates',
      description: 'Quarterly engineering briefs and project milestones. No spam.',
      placeholder: 'Enter work email',
      submitLabel: 'Subscribe',
      successMessage: 'You are subscribed to quarterly updates.',
    },
    socialLinks: [
      { platform: 'linkedin', label: 'LinkedIn', href: '#contact' },
      { platform: 'instagram', label: 'Instagram', href: '#contact' },
      { platform: 'youtube', label: 'YouTube', href: '#contact' },
    ],
    legalDocuments: [
      {
        id: 'privacy',
        label: 'Privacy Policy',
        updatedAt: 'January 2026',
        sections: [
          {
            heading: 'Information We Collect',
            body: 'We collect only the contact details you voluntarily submit through inquiry or newsletter forms, such as your name, work email address, and project summary.',
          },
          {
            heading: 'How We Use Your Data',
            body: 'Submitted details are used strictly to respond to project inquiries, share requested technical documentation, or send opted-in updates. We never sell or rent personal data to third parties.',
          },
          {
            heading: 'Data Retention & Rights',
            body: 'You may request access to, correction of, or deletion of your personal information at any time by contacting our team via email.',
          },
        ],
      },
      {
        id: 'terms',
        label: 'Terms of Service',
        updatedAt: 'January 2026',
        sections: [
          {
            heading: 'Use of Website Content',
            body: 'All specifications, project figures, and technical descriptions presented on this site are provided for general informational purposes and remain subject to formal engineering review.',
          },
          {
            heading: 'Intellectual Property',
            body: 'All trademarks, brand assets, diagrams, and documentation displayed on this website belong to their respective owners and may not be reproduced without written consent.',
          },
        ],
      },
      {
        id: 'cookies',
        label: 'Cookie Policy',
        updatedAt: 'January 2026',
        sections: [
          {
            heading: 'Essential Cookies',
            body: 'This template uses only strictly necessary browser storage required for core navigation and accessibility preferences. No invasive advertising trackers are enabled by default.',
          },
        ],
      },
    ],
    copyrightNotice: 'All rights reserved.',
  },
};
