/**
 * Copy for the two hub pages Google crawled but left out of the index (/insights and
 * /contact). The React screens and scripts/prerender.ts both read from here, so the
 * prerendered HTML and the hydrated page say the same thing.
 *
 * Keep every statement here verifiable from the rest of the site: no response-time
 * promises, opening hours or prices that are not published elsewhere.
 */

export interface InsightsTopic {
  id: string;
  heading: string;
  summary: string;
  /** Blog post slugs in reading order. Slugs not listed in any topic fall into "More guides". */
  slugs: string[];
}

export const INSIGHTS_INTRO = {
  heading: 'Useful notes for building a better local business.',
  lead:
    'Practical guides from BuiltbyGSV about websites, software, AI and local visibility, plus the problems behind the tools we build and open-source.',
  paragraphs: [
    'Each guide answers a question a business owner, clinic, school or founder usually asks before spending money on a website, an app or an automation: what it should cost, who should own it, what to ask a developer and what can wait until later. The advice comes from the same checks BuiltbyGSV uses on its own client and lab projects, and most guides link to the sources and project pages behind them.',
    'The guides are grouped by the decision they help with. If you are planning a first website, start with cost, ownership and quotes. If customers cannot find you, start with search and Google Business Profile. If the problem is inside the business, such as registers, fees, appointments or enquiries, start with the software and automation guides.',
  ],
};

export const INSIGHTS_TOPICS: InsightsTopic[] = [
  {
    id: 'planning',
    heading: 'Planning, pricing and owning a website',
    summary:
      'What a website or small business system should cost in India, how to compare quotes that are written in different ways, what to budget after launch and how to make sure the domain, hosting and code stay in your name.',
    slugs: [
      'website-cost-karaikal',
      'compare-website-quotes-india',
      'who-owns-your-website-domain-hosting-code',
      'website-maintenance-cost-after-launch',
      'website-project-brief-template',
      'karaikal-business-website-checklist',
      'thanjavur-business-digital-checklist',
    ],
  },
  {
    id: 'search',
    heading: 'Search and local visibility',
    summary:
      'How local customers actually find a business on Google, why a single-page site stops ranking, how to set up or recover a Google Business Profile, and how to keep a site fast and readable on the budget Android phones most visitors use.',
    slugs: [
      'local-seo-karaikal-business',
      'google-business-profile-setup-guide',
      'google-business-profile-suspended-fix',
      'why-one-page-websites-stop-ranking',
      'website-speed-on-budget-android-phones',
      'tamil-english-bilingual-website',
    ],
  },
  {
    id: 'operations',
    heading: 'Software for running the business',
    summary:
      'When to move off Excel and paper registers, how schools and coaching centres can track fees, whether a clinic should build or subscribe to appointment software, and how GST invoices and payments fit into a first web app.',
    slugs: [
      'move-business-off-excel-and-paper-registers',
      'school-coaching-centre-fee-management',
      'clinic-appointment-system-build-or-subscribe',
      'gst-invoices-and-payments-in-your-first-web-app',
      'organise-family-medical-records-india',
    ],
  },
  {
    id: 'product',
    heading: 'Building a product or MVP',
    summary:
      'How founders in India can estimate an MVP budget, the scope mistakes that make a first version late and expensive, and how to turn a hackathon project into something people can keep using.',
    slugs: ['mvp-development-cost-india', 'mvp-scope-mistakes-founders-make', 'make-a-hackathon-project-shippable'],
  },
  {
    id: 'ai',
    heading: 'AI, automation and messaging',
    summary:
      'Where automation saves measurable staff hours in a small business, how to brief an AI chatbot so it does not invent answers, when the WhatsApp Business API is worth it over the free app, and the workflows behind our own AI video tools.',
    slugs: [
      'ai-automation-small-business-tamil-nadu',
      'brief-an-ai-chatbot-that-does-not-make-things-up',
      'whatsapp-business-app-vs-api-clinics-shops',
      'clip-livestream-highlights-into-shorts-locally',
      'reel-press-workflow',
    ],
  },
  {
    id: 'open-source',
    heading: 'Open-source tools we built',
    summary:
      'Free tools BuiltbyGSV published for problems we had ourselves, with the setup steps and the trade-offs: using any controller with PS Remote Play on a PC, and sending text and files from Android to Windows without a cloud account.',
    slugs: ['use-any-controller-with-ps-remote-play-pc', 'send-text-and-files-android-to-windows-without-cloud'],
  },
];

/**
 * Guides linked from the footer of every page, so they are never reachable only
 * through /insights. Pick ones that are newer or answer a buying decision.
 */
export const FOOTER_GUIDES: { href: string; label: string }[] = [
  { href: '/insights/mvp-development-cost-india', label: 'MVP cost in India' },
  { href: '/insights/compare-website-quotes-india', label: 'Comparing website quotes' },
  { href: '/insights/who-owns-your-website-domain-hosting-code', label: 'Who owns your website' },
  { href: '/insights/website-maintenance-cost-after-launch', label: 'Website maintenance cost' },
  { href: '/insights/whatsapp-business-app-vs-api-clinics-shops', label: 'WhatsApp app vs API' },
  { href: '/insights/clinic-appointment-system-build-or-subscribe', label: 'Clinic appointment systems' },
];

/** The topic a guide belongs to, if any. */
export const topicForSlug = (slug: string) => INSIGHTS_TOPICS.find((topic) => topic.slugs.includes(slug));

/** Groups posts by topic, keeping topic order, and collects any unlisted posts at the end. */
export function groupPostsByTopic<T extends { slug: string }>(posts: T[]) {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const used = new Set<string>();
  const groups = INSIGHTS_TOPICS.map((topic) => {
    const items = topic.slugs.flatMap((slug) => {
      const post = bySlug.get(slug);
      if (!post) return [];
      used.add(slug);
      return [post];
    });
    return { ...topic, posts: items };
  }).filter((group) => group.posts.length > 0);
  const rest = posts.filter((post) => !used.has(post.slug));
  if (rest.length) {
    groups.push({
      id: 'more',
      heading: 'More guides',
      summary: 'Other notes from BuiltbyGSV projects.',
      slugs: rest.map((post) => post.slug),
      posts: rest,
    });
  }
  return groups;
}

export interface ContactSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const CONTACT_SECTIONS: ContactSection[] = [
  {
    heading: 'Who you will speak to',
    paragraphs: [
      'BuiltbyGSV is a small product and AI engineering studio based in Karaikal, Puducherry. Your message is read by the people who scope and build the work, and every project has a clear technical owner, so nothing is lost between a sales conversation and the build.',
    ],
  },
  {
    heading: 'Where we work',
    paragraphs: [
      'We work with businesses in Karaikal, Puducherry, Thanjavur and Bengaluru, and remotely with teams elsewhere in India. Project conversations can happen in English or Tamil, by email, phone or WhatsApp.',
    ],
    bullets: [
      'Karaikal and Puducherry: business websites, local search, clinic and ecommerce sites, custom software and AI automation',
      'Thanjavur: business websites, operations software and AI automation',
      'Bengaluru: product engineering and MVPs for early-stage teams',
      'Elsewhere in India: remote projects with written progress updates and review calls',
    ],
  },
  {
    heading: 'What the first conversation covers',
    paragraphs: [
      'The scoping conversation is free. We use it to understand the problem before suggesting a solution, and we will say so if an off-the-shelf tool would serve you better than a custom build.',
    ],
    bullets: [
      'Who has the problem today and how they handle it now',
      'What a useful first release must do, and what can wait',
      'Budget range, timeline and any fixed launch date',
      'Who will own the domain, hosting, code and data after launch',
      'What support looks like once the project is live',
    ],
  },
  {
    heading: 'Other enquiries',
    paragraphs: [
      'For internships, see the careers page. For an existing project, a collaboration or a question that is not a new build, email us with a short subject line and we will route it. Registration and GST details are listed on the registration and audits page.',
    ],
  },
];

export const CONTACT_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Is the first conversation free?',
    answer: 'Yes. Scoping is free, and you are under no obligation to continue after it.',
  },
  {
    question: 'Do I need a full specification before I contact you?',
    answer:
      'No. Four details are enough to begin: the problem you need to solve, who will use the result, what you use today and any fixed launch date. The guided project brief helps if you want to be more thorough.',
  },
  {
    question: 'Do you only work with businesses in Karaikal?',
    answer:
      'No. The studio is based in Karaikal and works with clients in Puducherry, Thanjavur, Bengaluru and elsewhere in India, with remote projects run through written updates and review calls.',
  },
  {
    question: 'Can we discuss the project in Tamil?',
    answer: 'Yes. Project communication is available in English and Tamil.',
  },
  {
    question: 'Will I own the website or software when it is finished?',
    answer:
      'Ownership of the domain, hosting accounts, code and data is agreed before the build starts, along with scope and launch criteria. Our guide on who owns your website explains what to ask for, whoever you hire.',
  },
  {
    question: 'I am not sure if I need a website, an app or an automation. Can you help decide?',
    answer:
      'Yes. Describe the problem rather than the solution, and we will recommend the smallest thing that solves it, including when that is an existing tool rather than something custom.',
  },
];

export const CONTACT_LINKS = [
  { label: 'Start a guided project brief', href: '/start-project' },
  { label: 'Who owns your website, domain, hosting and code', href: '/insights/who-owns-your-website-domain-hosting-code' },
  { label: 'Registration and audits', href: '/trust' },
  { label: 'Careers and internships', href: '/careers' },
  { label: 'How we work', href: '/process' },
];
