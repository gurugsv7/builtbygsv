import type { ContentPage } from './contentPages';
import { BUSINESS_REGISTRATION } from './data/credibility';
import type { Faq, ServiceAreaPage } from './serviceAreas';

export const SITE_URL = 'https://www.builtbygsv.in';

export const brandEntity = {
  studioName: 'BuiltbyGSV',
  legalName: BUSINESS_REGISTRATION.enterpriseName,
  /** Downloadable contact card for the studio, served from /public. */
  vcard: '/builtbygsv.vcf',
  email: 'admin@builtbygsv.in',
  location: 'Puducherry, India',
  linkedin: 'https://linkedin.com/in/gurugsv',
  github: 'https://github.com/gurugsv7',
  instagram: 'https://www.instagram.com/builtbygsv/',
  x: 'https://x.com/BuiltbyGSV',
};

export type LocationSlug = 'karaikal' | 'bengaluru' | 'thanjavur';

export interface LocationPage {
  slug: LocationSlug;
  path: string;
  city: string;
  alternateCity?: string;
  region: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  localFocus: string[];
  industries: string[];
  proof: string;
}

export const locationPages: LocationPage[] = [
  {
    slug: 'karaikal',
    path: '/web-software-developer-karaikal',
    city: 'Karaikal',
    region: 'Puducherry',
    title: 'Website Developer in Karaikal | Web Development | BuiltbyGSV',
    description:
      'Website developer in Karaikal. BuiltbyGSV designs websites, custom software and local SEO foundations for Karaikal businesses.',
    eyebrow: 'Web development rooted in Karaikal',
    intro:
      'Web development in Karaikal for businesses that need more than a template. BuiltbyGSV combines responsive website development, custom software development and practical local SEO.',
    localFocus: [
      'Website development for local businesses, built to convert calls and enquiries',
      'Google-friendly service pages and technical local SEO foundations',
      'Custom software development for booking, billing and daily workflows',
    ],
    industries: ['Clinics & healthcare', 'Retail & services', 'Education', 'Local startups'],
    proof:
      'The Thaai Clinic concept prototype explores appointment-focused UX and local record management for a Karaikal clinic context. It demonstrates interaction design, not a production healthcare deployment.',
  },
  {
    slug: 'bengaluru',
    path: '/web-software-developer-bengaluru',
    city: 'Bengaluru',
    alternateCity: 'Bangalore',
    region: 'Karnataka',
    title: 'Website & Software Developer in Bengaluru | BuiltbyGSV',
    description:
      'BuiltbyGSV builds React websites, custom software and practical AI features for Bengaluru startups and growing teams.',
    eyebrow: 'Building in Bengaluru',
    intro:
      'Fast-moving Bengaluru teams need product work that is thoughtful, shippable and easy to maintain. BuiltbyGSV turns early ideas and operational pain points into polished web software for Bengaluru and Bangalore teams.',
    localFocus: [
      'MVP design and development for founders and small product teams',
      'React, TypeScript, Supabase and API-powered web applications',
      'Practical AI features, internal tools and workflow automation',
    ],
    industries: ['SaaS & startups', 'Consumer apps', 'Professional services', 'AI products'],
    proof:
      'KAMAYUU, a BuiltbyGSV lab build, shows the approach Bengaluru product teams can expect: a clearly scoped idea, a dedicated rules engine and a working browser release with realtime multiplayer.',
  },
  {
    slug: 'thanjavur',
    path: '/web-software-developer-thanjavur',
    city: 'Thanjavur',
    alternateCity: 'Tanjore',
    region: 'Tamil Nadu',
    title: 'Web & Software Developer in Thanjavur | BuiltbyGSV',
    description:
      'BuiltbyGSV creates websites and custom business software for Thanjavur and Tanjore businesses, including SEO-ready sites, dashboards and business automation.',
    eyebrow: 'Serving the Thanjavur region',
    intro:
      'BuiltbyGSV helps established businesses and new ventures in Thanjavur modernise how they present, sell and operate—with clear design and software built around real workflows.',
    localFocus: [
      'Professional websites for regional businesses and institutions',
      'Custom dashboards, customer portals and operations software',
      'Search-ready content structure for Thanjavur and Tanjore audiences',
    ],
    industries: ['Manufacturing', 'Education', 'Healthcare', 'Retail & hospitality'],
    proof:
      'The same product-led process used across BuiltbyGSV projects—understand, design, build, ship and improve—is available to clients across the Thanjavur region.',
  },
];

export const getLocationPage = (pathname: string) =>
  locationPages.find((page) => page.path === pathname.replace(/\/$/, '') || page.path === pathname);

export const homeMetadata = {
  title: 'BuiltbyGSV | Product & AI Engineering Studio',
  description:
    'BuiltbyGSV is a Product & AI Engineering Studio designing custom software, web platforms, AI systems and automation around real business problems.',
};

export const createOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: brandEntity.studioName,
      legalName: brandEntity.legalName,
      taxID: BUSINESS_REGISTRATION.gstin,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'Udyam Registration Number',
        value: BUSINESS_REGISTRATION.udyamNumber,
        url: BUSINESS_REGISTRATION.udyamPortal,
      },
      foundingDate: BUSINESS_REGISTRATION.commencementDate,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karaikal',
        addressRegion: 'Puducherry',
        addressCountry: 'IN',
      },
      description: homeMetadata.description,
      logo: `${SITE_URL}/assets/builtbygsv-logo.png`,
      alternateName: ['Built by GSV'],
      url: SITE_URL,
      email: brandEntity.email,
      // Only profiles owned by the company itself belong here.
      sameAs: [brandEntity.instagram, brandEntity.x],
      areaServed: [
        { '@type': 'City', name: 'Karaikal' },
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'City', name: 'Bangalore' },
        { '@type': 'City', name: 'Thanjavur' },
        { '@type': 'City', name: 'Tanjore' },
        { '@type': 'AdministrativeArea', name: 'Puducherry' },
      ],
      knowsAbout: [
        'Web Development',
        'Website Development',
        'Custom Software Development',
        'AI Solutions',
        'AI/ML Engineering',
        'Business Automation',
        'Technical SEO',
        'React',
        'Node.js',
        'Python',
        'MERN Stack',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        email: brandEntity.email,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Tamil'],
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#professional-service`,
      name: 'BuiltbyGSV Product & AI Engineering Studio',
      url: SITE_URL,
      image: `${SITE_URL}/og-cover.png`,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      email: brandEntity.email,
      priceRange: 'Custom project pricing',
      areaServed: [
        { '@type': 'City', name: 'Karaikal' },
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'City', name: 'Thanjavur' },
        { '@type': 'City', name: 'Tanjore' },
        { '@type': 'AdministrativeArea', name: 'Puducherry' },
      ],
      serviceType: [
        'Website Development',
        'Custom Software Development',
        'AI Solutions',
        'Business Automation',
        'Technical SEO',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: brandEntity.studioName,
      alternateName: ['Built by GSV'],
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
});

/**
 * Shared JSON-LD builders.
 *
 * Both the browser router and scripts/prerender.ts call these, so the markup a
 * crawler sees in the static HTML is identical to what the SPA maintains after
 * hydration. Keeping one source removes the drift REMEDIATION.md flagged.
 */

export const createFaqSchema = (canonicalUrl: string, faqs: Faq[]) => ({
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export const createBreadcrumbSchema = (
  canonicalUrl: string,
  trail: { path: string; label: string }[],
) => ({
  '@type': 'BreadcrumbList',
  '@id': `${canonicalUrl}#breadcrumb`,
  itemListElement: trail.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
  })),
});

/** Breadcrumb trail for a city spoke page: Home > City hub > Service. */
export const serviceAreaBreadcrumbTrail = (page: ServiceAreaPage) => [
  { path: '/', label: 'Home' },
  { path: `/web-software-developer-${page.citySlug}`, label: page.city },
  { path: page.path, label: page.serviceName },
];

/**
 * Service node for a city spoke.
 *
 * Note there is deliberately no PostalAddress or LocalBusiness node anywhere in
 * this file: BuiltbyGSV has no verifiable street address, and publishing one it
 * cannot verify would be a fabricated local signal. areaServed carries the
 * geographic relevance instead.
 */
export const createServiceAreaSchema = (page: ServiceAreaPage) => {
  const canonicalUrl = `${SITE_URL}${page.path}`;
  return [
    {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: `${page.serviceName} in ${page.city}`,
      description: page.answer,
      serviceType: page.serviceType,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': 'City', name: page.city },
        ...(page.alternateCity ? [{ '@type': 'City', name: page.alternateCity }] : []),
        { '@type': 'AdministrativeArea', name: page.region },
      ],
      url: canonicalUrl,
      offers: page.priceBands.map((band) => ({
        '@type': 'Offer',
        name: band.name,
        description: band.fits,
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'INR',
          description: band.range,
        },
      })),
    },
    createFaqSchema(canonicalUrl, page.faqs),
    createBreadcrumbSchema(canonicalUrl, serviceAreaBreadcrumbTrail(page)),
  ];
};

/** BlogPosting plus, where the article answers questions, an FAQPage node. Shared by the SPA and prerender. */
export const createBlogPostSchema = (post: {
  path: string; title: string; description: string; published: string; updated: string;
  category: string; sections: { paragraphs: string[]; bullets?: string[] }[];
  faqs?: Faq[];
}) => {
  const canonicalUrl = `${SITE_URL}${post.path}`;
  const words = post.sections
    .flatMap((section) => [...section.paragraphs, ...(section.bullets ?? [])])
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return [
    {
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}/og-cover.png`,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: canonicalUrl,
      articleSection: post.category,
      ...(words ? { wordCount: words } : {}),
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    ...(post.faqs?.length ? [createFaqSchema(canonicalUrl, post.faqs)] : []),
  ];
};

export interface JobPostingInput { id: string; title: string; description: string; contributions: readonly string[]; interests: string; duration: string; datePosted: string; path: string; applicationEmail?: string; unpaid?: boolean }

/** JobPosting markup for a remote India internship, applied for by email (so directApply is false). */
export const createJobPostingSchema = (job: JobPostingInput) => {
  const url = `${SITE_URL}${job.path}`;
  const html = `<p>${job.description}</p><p><strong>Work you could contribute to:</strong></p><ul>${job.contributions.map(item => `<li>${item}</li>`).join('')}</ul><p><strong>What to bring:</strong> ${job.interests}</p><p>This is a ${job.duration} remote internship open to candidates based in India. ${job.unpaid ? "This internship is unpaid. Start date and expectations are discussed during the application process." : "Start date and compensation are confirmed during application discussions."} Apply by email to ${job.applicationEmail ?? brandEntity.email}.</p>`;
  return {
    '@type': 'JobPosting',
    '@id': `${url}#job`,
    title: job.title,
    description: html,
    datePosted: job.datePosted,
    employmentType: 'INTERN',
    directApply: false,
    url,
    identifier: { '@type': 'PropertyValue', name: 'BuiltbyGSV', value: job.id },
    hiringOrganization: { '@type': 'Organization', name: brandEntity.studioName, sameAs: SITE_URL, '@id': `${SITE_URL}/#organization` },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: { '@type': 'Country', name: 'India' },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    industries: 'Software development',
  };
};

export const createContentPageSchema = (page: ContentPage) => {
  const canonicalUrl = `${SITE_URL}${page.path}`;
  return [
    createFaqSchema(canonicalUrl, page.faqs),
    createBreadcrumbSchema(canonicalUrl, [
      { path: '/', label: 'Home' },
      { path: page.path, label: page.h1 },
    ]),
  ];
};
