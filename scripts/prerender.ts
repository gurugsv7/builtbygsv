import { BRIEF_STEPS } from '../src/data/projectBrief.ts';
import { CAREERS, careerPath } from '../src/data/careers.ts';
import { WEBSITE_INFORMATION } from '../src/data/websiteInformation.ts';
import { AUDIT_METHOD, BUSINESS_REGISTRATION, EXCLUDED_EVIDENCE_PROJECTS, type WebsiteAudit } from '../src/data/credibility.ts';
import auditData from '../src/data/websiteAudits.json';
import { CAPABILITIES, DELIVERY_STEPS, PRINCIPLES, STUDIO } from '../src/data/studio.ts';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { BLOG_INDEX_METADATA, blogPosts, relatedBlogPosts } from '../src/blog.ts';
import { contentPages } from '../src/contentPages.ts';
import { PROJECTS, SERVICES } from '../src/data/mockData.ts';
import { appRouteMetadata, notFoundMetadata } from '../src/routes.ts';
import {
  createBlogPostSchema,
  createContentPageSchema,
  createJobPostingSchema,
  createOrganizationSchema,
  createServiceAreaSchema,
  locationPages,
  SITE_URL,
} from '../src/seo.ts';
import { serviceAreaPages, serviceAreaPagesForCity } from '../src/serviceAreas.ts';
import {
  createStudentPageSchema, LAST_CHECKED, PACK_EXTRAS, STUDENT_FAQS, STUDENT_PAGE, STUDENT_SOURCES, STUDENT_TOOLS,
} from '../src/content/studentTools.ts';
import { CONNECT_PAGE, DEVDAY_PAGE, HOME_APPS, TOUR_PAGE } from '../src/content/devday.ts';
import { CONTACT_FAQS, CONTACT_LINKS, CONTACT_SECTIONS, FOOTER_GUIDES, groupPostsByTopic, INSIGHTS_INTRO } from '../src/content/hubPages.ts';

const distDir = resolve('dist');
const template = await readFile(resolve(distDir, 'index.html'), 'utf8');

type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
};

type RenderPage = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  sections: ContentSection[];
  schemaNodes?: Record<string, unknown>[];
  /** Social preview for this page; defaults to the site-wide cover. */
  image?: { url: string; alt: string };
};

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const primaryLinks = [
  ['/', 'Home'],
  ['/projects', 'Work'],
  ['/services', 'Services'],
  ['/process', 'Process'],
  ['/about', 'About us'],
  ['/trust', 'Registration & audits'],
  ['/careers', 'Careers'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact'],
  ['/start-project', 'Start a Project'],
] as const;

const servicePaths: Record<string, string> = {
  'web-dev': '/services/web-development',
  'software-dev': '/services/custom-software-development',
  'ai-solutions': '/services/ai-solutions',
  automation: '/services/automation',
};

const staticPageContent: Record<string, Omit<RenderPage, 'path' | 'title' | 'description'>> = {
  '/': {
    eyebrow: STUDIO.positioning,
    heading: 'We build digital products that create real impact.',
    intro:
      'BuiltbyGSV helps businesses and founders turn a specific customer problem or internal bottleneck into a product people can use. The work covers responsive websites, custom software, AI-assisted features and reliable automation.',
    sections: [
      {
        heading: 'Engineering products from idea to scale',
        bullets: CAPABILITIES.map(item => `${item.title}: ${item.description}`),
        paragraphs: [
          'Website projects combine clear information architecture, responsive design, accessible interaction and search-ready technical foundations. Software projects start with the team workflow, then shape dashboards, portals and integrations around the people who will use them.',
          'AI work focuses on useful tasks such as search, extraction, assistance and content operations. Each feature needs a defined source of truth, cost boundary and human fallback before it reaches production.',
        ],
      },
      {
        heading: 'Selected Work',
        bullets: PROJECTS.map(project => `${project.title} (${project.detailData?.engagement}): ${project.subtitle}`),
      },
      {
        heading: 'A small studio with direct accountability',
        paragraphs: [
          'We connect product thinking, design and engineering from discovery through launch. Each engagement has a defined scope, review points and a clear technical owner.',
        ],
        bullets: ['Based in Puducherry, working across Karaikal, Bengaluru and Thanjavur', 'React, TypeScript, Node.js, Python and modern cloud tooling', 'Project scope, ownership and launch criteria agreed before the build'],
      },
      {
        heading: 'How we build',
        bullets: DELIVERY_STEPS.map(step => `${step.title}: ${step.description}`),
      },
      {
        heading: 'Where BuiltbyGSV works',
        paragraphs: [
          'Each city page covers the broad service, and the pages beneath it go into one service in depth rather than repeating the same copy with a different heading.',
        ],
        bullets: [
          ...locationPages.map((page) => `${page.city}: ${SITE_URL}${page.path}`),
          ...serviceAreaPages.map((page) => `${page.serviceName} in ${page.city}: ${SITE_URL}${page.path}`),
        ],
      },
      {
        heading: 'Reference',
        paragraphs: ['Pricing, common questions and how to choose between a freelancer, an agency and a studio.'],
        bullets: contentPages.map((page) => `${page.h1} ${SITE_URL}${page.path}`),
      },
      {
        heading: 'Start with the problem',
        paragraphs: [
          'A useful first message explains who needs help, what they do today and what must improve. BuiltbyGSV can then recommend a focused first release instead of filling the scope with features that do not support the outcome.',
        ],
      },
    ],
  },
  '/projects': {
    eyebrow: 'Selected work',
    heading: 'Web, software and AI projects shaped around real constraints.',
    intro:
      'Each case study explains the user problem, the product response and the technical choices behind the build. Browse the full project pages for scope, stack and next steps.',
    sections: [
      {
        heading: 'Case studies',
        paragraphs: PROJECTS.map(
          (project) => `${project.title}: ${project.description} ${project.solutionProvided ?? ''}`,
        ),
        bullets: PROJECTS.map((project) => `${project.category} case study: ${SITE_URL}/projects/${project.id}`),
      },
      {
        heading: 'How to read the work',
        paragraphs: [
          'Projects include finished client work, active builds and BuiltbyGSV lab products. The status on each card distinguishes shipped work from concepts still being developed, while the case study records the current scope without presenting future features as complete.',
        ],
      },
    ],
  },
  '/services': {
    eyebrow: 'Services',
    heading: 'Product work that connects design decisions to maintainable code.',
    intro:
      'Choose a focused website, a custom operating tool, an AI-assisted feature or an automation project. Every engagement starts with the business problem and the people who need the result.',
    sections: [
      {
        heading: 'Website development',
        paragraphs: ['Responsive business websites and web applications with accessible components, clear content structure, performance checks and technical SEO included in the build.'],
      },
      {
        heading: 'Custom software',
        paragraphs: ['Dashboards, portals and API-powered systems designed around the workflow your team already understands, with room to improve the parts that create delays or duplicate work.'],
      },
      {
        heading: 'AI and automation',
        paragraphs: ['Practical assistants, retrieval-based search, document extraction and tool integrations with usage boundaries, validation and a clear route for human review.'],
      },
    ],
  },
  '/process': {
    eyebrow: 'Product process',
    heading: 'A clear route from the first question to a supportable release.',
    intro:
      'The process keeps scope, design and engineering decisions visible. Each stage ends with something concrete to review before more time is committed.',
    sections: [
      { heading: 'Discover', paragraphs: ['Define the audience, current workflow, business goal and evidence that would make the project worth continuing. Existing products, analytics and customer questions are more useful here than a long feature wishlist.'] },
      { heading: 'Plan and design', paragraphs: ['Turn the discovery notes into user flows, a release boundary and interface direction. High-risk interactions are tested before the team builds the full product.'] },
      { heading: 'Build and verify', paragraphs: ['Implement in reviewable slices, test important routes and keep performance, accessibility and search behavior in the release checklist.'] },
      { heading: 'Launch and improve', paragraphs: ['Deploy with ownership, monitoring and handover documented. Later work follows observed use and support needs instead of assumptions made before launch.'] },
    ],
  },
  '/about': {
    eyebrow: 'Company',
    heading: 'We build technology around the problem.',
    intro:
      'BuiltbyGSV is a product and AI engineering studio focused on designing and building useful, dependable digital products.',
    sections: [
      {
        heading: 'Our principles',
        bullets: PRINCIPLES.map(item => `${item.title} ${item.description}`),
      },
      {
        heading: 'Working style',
        paragraphs: [
          'We start with the user and the operating constraints, then choose technology that fits the release. Product thinking, interface design and engineering inform each other throughout the build.',
          'The studio works with React, TypeScript, Node.js, Python, PostgreSQL, Supabase, Docker and AWS. The exact stack follows the product, team and maintenance plan.',
        ],
      },
      {
        heading: 'Where the work happens',
        paragraphs: ['BuiltbyGSV is based in Puducherry and works with businesses in Karaikal, Bengaluru, Thanjavur and remote teams elsewhere in India. English and Tamil are available for project communication.'],
      },
    ],
  },
  '/contact': {
    eyebrow: 'Contact BuiltbyGSV',
    heading: 'Bring the problem. We will shape a sensible first build.',
    intro:
      'Contact BuiltbyGSV about a website, custom software product, AI feature or business automation. A short description is enough to begin.',
    sections: [
      {
        heading: 'What to include',
        paragraphs: ['Describe the problem, who experiences it, what you use today and any fixed launch date. Screenshots or examples help when an existing workflow is involved.'],
        bullets: ['Email: admin@builtbygsv.in', 'Phone and WhatsApp: +91-74488-65095', 'Location: Karaikal, Puducherry, India'],
      },
      {
        heading: 'What happens next',
        paragraphs: ['We will review the context and ask for the missing details needed to define scope. The guided project brief lets you download or copy your answers and send them by email. Saving a draft in this browser is optional.'],
      },
      ...CONTACT_SECTIONS,
      {
        heading: 'Common questions before getting in touch',
        paragraphs: CONTACT_FAQS.map((faq) => `${faq.question} ${faq.answer}`),
      },
      { heading: 'Related pages', links: CONTACT_LINKS },
    ],
  },
};

staticPageContent['/start-project'] = {
  eyebrow: 'Project enquiry', heading: 'Start a Project.',
  intro: 'Create a clear project brief for BuiltbyGSV. Describe your business, goals, scope, delivery needs, budget and timeline, then review and email your brief to admin@builtbygsv.in.',
  sections: [...BRIEF_STEPS.map(step => ({ heading: step.title, paragraphs: [step.description], bullets: step.fields.map(field => field.label) })), { heading: 'Review and send', paragraphs: ['Download or copy the full brief and attach or paste it into your email. Nothing is submitted automatically. You can optionally save a draft in your browser and delete it later.'] }],
};

staticPageContent['/careers'] = {
  eyebrow: 'Careers at BuiltbyGSV',
  heading: 'Build with purpose. Grow through the work.',
  intro: 'We are hiring Software Engineer, Web Developer, Full Stack Developer and Software Developer Interns for six-month internships at BuiltbyGSV. All roles are remote, open to candidates in India.',
  sections: [
    ...CAREERS.map(role => ({ heading: role.title, paragraphs: [role.description, `Duration: ${role.duration}.`, `Location: ${role.location}.`], bullets: [...role.contributions], links: [{ label: `${role.title}: role details and how to apply`, href: careerPath(role) }] })),
    { heading: 'Apply by email', paragraphs: ['Email admin@builtbygsv.in with the role in the subject, a short introduction, your resume or profile, relevant work and availability. Start date, work arrangement and compensation will be confirmed during application discussions.'] },
  ],
};
for (const role of CAREERS) {
  staticPageContent[careerPath(role)] = {
    eyebrow: `Careers · ${role.duration} internship · ${role.location}`, heading: role.title, intro: role.description,
    sections: [
      { heading: 'Work you could contribute to', bullets: [...role.contributions] },
      { heading: 'More opportunities', links: [{ label: 'All open internships at BuiltbyGSV', href: '/careers' }, ...CAREERS.filter(other => other.id !== role.id).map(other => ({ label: other.title, href: careerPath(other) }))] },
      { heading: 'What to bring', paragraphs: [role.interests] },
      { heading: 'Apply by email', paragraphs: [`Email admin@builtbygsv.in with ${role.title} in the subject. Include an introduction, your resume or profile, work samples and availability. The internship lasts six months. The role is remote, open to candidates in India. Start date and compensation will be confirmed during application discussions.`] },
    ],
  };
}
staticPageContent['/careers'].schemaNodes = [{
  '@type': 'ItemList', '@id': `${SITE_URL}/careers#openings`, name: 'Open internships at BuiltbyGSV',
  itemListElement: CAREERS.map((role, index) => ({ '@type': 'ListItem', position: index + 1, name: role.title, url: `${SITE_URL}${careerPath(role)}` })),
}];
for (const role of CAREERS) {
  staticPageContent[careerPath(role)].schemaNodes = [createJobPostingSchema({ ...role, path: careerPath(role) })];
}
staticPageContent['/website-information'] = {
  eyebrow: 'Website information', heading: 'Using this website. Contacting our studio.',
  intro: 'How BuiltbyGSV project briefs, internship applications and external links work on this website.',
  sections: WEBSITE_INFORMATION.map(section => ({ heading: section.title, paragraphs: [section.text] })),
};
staticPageContent['/trust'] = {
  eyebrow: 'Business details & delivery evidence', heading: 'Know who you’re building with.',
  intro: 'BuiltbyGSV is a registered product and AI engineering studio based in Karaikal, Puducherry, India.',
  sections: [
    { heading: 'Business registration', paragraphs: [
      `Enterprise name: ${BUSINESS_REGISTRATION.enterpriseName}. Udyam registration: ${BUSINESS_REGISTRATION.udyamNumber}, registered 8 October 2026. Certificate classification: Micro enterprise, 2026–27. Major activity: services.`,
      `GSTIN: ${BUSINESS_REGISTRATION.gstin}. Registration approval communicated by GSTN on 21 October 2026 for Puducherry.`,
      'Details reviewed 12 November 2026 against our Udyam certificate and registration emails. Registration identifies the enterprise; it is not a government endorsement of our services. This page does not provide a live tax-compliance status.',
      `Verify Udyam via Print/Verify at ${BUSINESS_REGISTRATION.udyamPortal}. Check current GST taxpayer details at ${BUSINESS_REGISTRATION.gstPortal}. The portals may require a CAPTCHA.`,
    ] },
    { heading: 'Website quality audits', paragraphs: [AUDIT_METHOD, 'Performance, accessibility, best practices and technical SEO are scored out of 100. An automated accessibility score is not a full accessibility assessment.'],
      bullets: (auditData as WebsiteAudit[]).filter(audit => !EXCLUDED_EVIDENCE_PROJECTS.includes(audit.id)).map(audit => `${audit.title} (${audit.engagement}), ${audit.url}, ${audit.strategy}, ${audit.checkedAt}: ${audit.status === 'complete' && audit.scores ? `Performance ${audit.scores.performance}/100, accessibility ${audit.scores.accessibility}/100, best practices ${audit.scores.bestPractices}/100, SEO ${audit.scores.seo}/100. Lighthouse ${audit.lighthouseVersion}. Report: ${SITE_URL}${audit.report}` : 'Audit unavailable. No score is claimed.'}`) },
    { heading: 'Inspect the work and its scope', bullets: PROJECTS.filter(project => !EXCLUDED_EVIDENCE_PROJECTS.includes(project.id)).map(project => `${project.title}: ${project.detailData?.engagement} · ${project.status}. ${SITE_URL}/projects/${project.id}`) },
    { heading: 'Talk directly to the studio', paragraphs: ['Ask about project scope, ownership, delivery milestones or supporting business documents. Contact admin@builtbygsv.in.'] },
  ],
};

const renderHeader = () => `
  <header style="border-bottom:1px solid #d9dfdd;padding-bottom:20px;margin-bottom:48px">
    <a href="/" style="font-weight:900;color:#131921;text-decoration:none">Builtby<span style="color:#0F8B75">GSV</span></a>
    <nav aria-label="Primary navigation" style="display:flex;flex-wrap:wrap;gap:14px;margin-top:18px">
      ${primaryLinks.map(([href, label]) => `<a href="${href}" style="color:#0F8B75">${label}</a>`).join('')}
    </nav>
  </header>`;

const renderSections = (sections: ContentSection[]) =>
  sections
    .map(
      (section) => `
        <section style="margin-top:42px">
          <h2 style="font-size:26px;line-height:1.2;margin:0 0 14px">${escapeHtml(section.heading)}</h2>
          ${(section.paragraphs ?? []).map((paragraph) => `<p style="line-height:1.75;color:#475569">${linkSiteUrls(paragraph)}</p>`).join('')}
          ${section.bullets?.length ? `<ul style="line-height:1.75;color:#334155">${section.bullets.map((item) => `<li>${linkSiteUrls(item)}</li>`).join('')}</ul>` : ''}
          ${section.links?.length ? `<ul>${section.links.map(link => `<li><a href="${escapeHtml(link.href)}" style="color:#087260">${escapeHtml(link.label)}</a></li>`).join('')}</ul>` : ''}
        </section>`,
    )
    .join('');

// Preserve real anchors in the initial HTML; a plain URL is not a crawlable link.
const linkSiteUrls = (value: string) => escapeHtml(value).replace(
  /https:\/\/www\.builtbygsv\.in(?:\/[a-zA-Z0-9_/#-]*)?/g,
  url => `<a href="${url}" style="color:#087260;text-decoration:underline">${url}</a>`,
);

const renderSnapshot = (page: RenderPage) => `
  <!-- SEO_SNAPSHOT_START -->
  <main style="max-width:980px;margin:0 auto;padding:40px 24px 64px;font-family:Arial,sans-serif;color:#131921">
    ${renderHeader()}
    <article>
      <p style="color:#0F8B75;font-weight:800;letter-spacing:.12em;text-transform:uppercase">${escapeHtml(page.eyebrow)}</p>
      <h1 style="font-size:clamp(38px,7vw,68px);line-height:1.04;margin:18px 0;max-width:850px">${escapeHtml(page.heading)}</h1>
      <p style="font-size:19px;line-height:1.75;color:#475569;max-width:780px">${escapeHtml(page.intro)}</p>
      ${renderSections(page.sections)}
    </article>
    <footer style="border-top:1px solid #d9dfdd;margin-top:52px;padding-top:24px">
      <p style="font-weight:700">Have a project to discuss? <a href="/contact" style="color:#0F8B75">Contact BuiltbyGSV</a>.</p>
      <p style="line-height:1.9"><a href="/faq" style="color:#087260">FAQs</a> · <a href="/pricing" style="color:#087260">Pricing &amp; scope</a> · <a href="/website-information" style="color:#087260">Website &amp; enquiries</a> · <a href="/trust" style="color:#087260">Registration &amp; audits</a></p>
      <nav aria-label="Guides"><p style="font-weight:700;margin-bottom:6px">Guides</p><ul style="line-height:1.9">${FOOTER_GUIDES.map(guide => `<li><a href="${guide.href}" style="color:#087260">${escapeHtml(guide.label)}</a></li>`).join('')}<li><a href="/insights" style="color:#087260">All guides</a></li></ul></nav>
    </footer>
  </main>
  <!-- SEO_SNAPSHOT_END -->`;

const breadcrumbNode = (page: RenderPage) => {
  if (page.path === '/') return null;
  const segments = page.path.split('/').filter(Boolean);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${page.path}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      ...segments.map((segment, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: index === segments.length - 1 ? page.heading : segment.replaceAll('-', ' '),
        item: `${SITE_URL}/${segments.slice(0, index + 1).join('/')}`,
      })),
    ],
  };
};

const renderDocument = (page: RenderPage, options: { noindex?: boolean } = {}) => {
  const canonical = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const schema = createOrganizationSchema();
  if (!options.noindex) {
    schema['@graph'].push({
      '@type': page.path === '/contact' ? 'ContactPage' : 'WebPage',
      '@id': `${canonical}#webpage`,
      name: page.heading,
      description: page.description,
      url: canonical,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-IN',
    } as never);
    const breadcrumb = breadcrumbNode(page);
    if (breadcrumb) schema['@graph'].push(breadcrumb as never);
    for (const node of page.schemaNodes ?? []) schema['@graph'].push(node as never);

    // Pages that supply their own breadcrumb (service areas, reference pages) would
    // otherwise collide with the generic one above on the same @id, which makes the
    // graph invalid. Last node wins, so the page-specific version is kept.
    const byId = new Map<string, unknown>();
    const anonymous: unknown[] = [];
    for (const node of schema['@graph'] as { '@id'?: string }[]) {
      if (node['@id']) byId.set(node['@id'], node);
      else anonymous.push(node);
    }
    schema['@graph'] = [...byId.values(), ...anonymous] as typeof schema['@graph'];
  }

  const image = page.image ?? DEFAULT_IMAGE;
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${options.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<link rel="alternate" hreflang="en-IN" href="[^"]*" \/>/, `<link rel="alternate" hreflang="en-IN" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${escapeHtml(image.url)}" />`)
    .replace(/<meta property="og:image:type" content="[^"]*" \/>/, `<meta property="og:image:type" content="${image.url.endsWith('.jpg') ? 'image/jpeg' : 'image/png'}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${escapeHtml(image.alt)}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${escapeHtml(image.url)}" />`)
    .replace(/<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="structured-data" type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`)
    .replace(/<!-- SEO_SNAPSHOT_START -->[\s\S]*?<!-- SEO_SNAPSHOT_END -->/, renderSnapshot(page).trim());
};

const writeRoute = async (page: RenderPage) => {
  const outputDir = page.path === '/' ? distDir : resolve(distDir, page.path.slice(1));
  await mkdir(outputDir, { recursive: true });
  await writeFile(resolve(outputDir, 'index.html'), renderDocument(page));
};

for (const service of Object.values(SERVICES)) {
  const path = servicePaths[service.id];
  staticPageContent[path] = {
    eyebrow: 'BuiltbyGSV service',
    heading: service.title,
    intro: service.description,
    sections: [],
  };
}

staticPageContent['/services'].sections.push({
  heading: 'Explore each service',
  links: Object.values(SERVICES).map(service => ({ label: service.title, href: servicePaths[service.id] })),
});
staticPageContent['/'].sections.push({
  heading: 'Explore our services',
  links: Object.values(SERVICES).map(service => ({ label: service.title, href: servicePaths[service.id] })),
});

const appPages: RenderPage[] = Object.entries(appRouteMetadata).map(([path, metadata]) => {
  const content = staticPageContent[path];
  if (!content) throw new Error(`Missing prerender content for ${path}`);
  return { path, ...metadata, ...content };
});

for (const service of Object.values(SERVICES)) {
  const path = servicePaths[service.id];
  const page = appPages.find((candidate) => candidate.path === path);
  if (!page) continue;
  page.sections = [
    {
      heading: `What ${service.title.toLowerCase()} includes`,
      paragraphs: [service.description, 'The release is scoped around a real user journey, with accessibility, performance, security and maintainability reviewed before launch.'],
      bullets: service.features.map((feature) => `${feature.title}: ${feature.details ?? feature.description}`),
    },
    {
      heading: 'Technology and delivery',
      paragraphs: [`The working stack may include ${service.techStack.join(', ')}. The final choice follows the product constraints and the team that will maintain it.`],
      bullets: [`Typical starting point: ${service.startingPrice}`, `Typical timeline: ${service.timeline}`],
    },
    {
      heading: 'A focused first release',
      paragraphs: ['Before development starts, BuiltbyGSV identifies the core outcome, the smallest useful release and the checks that prove it is ready. Optional features stay separate so the launch does not depend on untested assumptions.'],
    },
    {
      heading: 'Explore the work and plan your project',
      links: [
        { label: 'Compare all services', href: '/services' },
        { label: 'See project case studies', href: '/projects' },
        ...(service.id === 'software-dev' || service.id === 'web-dev' ? [{ label: 'S4SkillUp career platform case study', href: '/projects/s4skillup' }] : []),
        { label: 'Development process', href: '/process' },
        { label: 'Start a project brief', href: '/start-project' },
      ],
    },
  ];
  page.schemaNodes = [{
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name: service.title,
    description: service.description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'IN',
    url: `${SITE_URL}${path}`,
  }];
}

const DEFAULT_IMAGE = { url: `${SITE_URL}/og-cover.png`, alt: 'BuiltbyGSV - Product & AI Engineering Studio' };

const projectPages: RenderPage[] = PROJECTS.map((project) => {
  const path = `/projects/${project.id}`;
  const title = project.detailData?.seoTitle ?? `${project.title} Case Study | BuiltbyGSV`;
  const description = project.detailData?.seoDescription ?? project.description;
  const answer = project.detailData?.answerBlock;
  return {
    path,
    title,
    description,
    eyebrow: `${project.detailData?.engagement} · ${project.category} case study · ${project.status}`,
    image: { url: project.detailData?.publicImageUrl ?? DEFAULT_IMAGE.url, alt: `${project.title} by BuiltbyGSV: ${project.subtitle}` },
    heading: project.title,
    intro: project.description,
    sections: [
      { heading: 'The problem', paragraphs: [project.problemStatement ?? project.description] },
      { heading: 'The product response', paragraphs: [project.solutionProvided ?? project.subtitle, ...(project.detailData?.storyParagraphs ?? [])] },
      {
        heading: 'Scope and technology',
        paragraphs: [typeof answer === 'string' ? answer : answer?.answer ?? `${project.title} was built around a defined user problem and a maintainable release path.`],
        bullets: [`Status: ${project.status}`, `Engagement: ${project.detailData?.engagement ?? project.category}`, `Technology: ${project.tags.join(', ')}`, `Year: ${project.year ?? 'Current'}`],
      },
      { heading: 'Next steps', paragraphs: [(project.detailData?.whatsNextItems ?? ['Measure real use, resolve launch feedback and prioritize the next release from evidence.']).join(' ')] },
      {
        heading: 'Project evidence and related services',
        links: [
          ...(project.detailData?.liveUrl ? [{ label: `Visit ${project.title}`, href: project.detailData.liveUrl }] : []),
          ...(project.detailData?.sourceCodeUrl ? [{ label: 'View source code', href: project.detailData.sourceCodeUrl }] : []),
          ...(project.detailData?.relatedLinks ?? []),
        ],
      },
    ],
    schemaNodes: [{
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}${path}#creative-work`,
      name: project.title,
      headline: title,
      description,
      url: `${SITE_URL}${path}`,
      image: project.detailData?.publicImageUrl ?? `${SITE_URL}/og-cover.png`,
      creator: { '@id': `${SITE_URL}/#organization` },
      dateCreated: project.year,
      keywords: [...project.tags, project.category, 'BuiltbyGSV'],
      inLanguage: 'en-IN',
    }],
  };
});

const locationRenderPages: RenderPage[] = locationPages.map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  eyebrow: `${page.region} · ${page.eyebrow}`,
  heading: `Website developer in ${page.city}.`,
  intro: page.intro,
  sections: [
    { heading: `Work for ${page.city} businesses`, paragraphs: ['BuiltbyGSV works directly with local businesses and product teams that need a clearer website, a custom operating tool or a practical way to automate repetitive work.'], bullets: page.localFocus },
    { heading: 'Relevant sectors', paragraphs: [`The service fits ${page.industries.join(', ')}. Scope follows the customer journey and the operational work behind it rather than a fixed industry template.`] },
    { heading: 'Local proof', paragraphs: [page.proof] },
    {
      heading: `Specific services in ${page.city}`,
      paragraphs: [`Each of these pages covers one service in depth rather than repeating this page with a different heading.`],
      bullets: serviceAreaPagesForCity(page.slug).map(
        (spoke) => `${spoke.serviceName} in ${spoke.city}: ${SITE_URL}${spoke.path}`,
      ),
    },
    { heading: 'Planning a project', paragraphs: [`Start with the customer action or team workflow that needs to improve. BuiltbyGSV can then recommend the right mix of website content, software, local search work and integrations for a ${page.city} project.`] },
  ],
  schemaNodes: [{
    '@type': 'Service',
    '@id': `${SITE_URL}${page.path}#service`,
    name: `Website and Software Development in ${page.city}`,
    serviceType: ['Web Development', 'Custom Software Development'],
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'City', name: page.city },
    url: `${SITE_URL}${page.path}`,
  }],
}));

const blogIndex: RenderPage = {
  path: '/insights',
  title: BLOG_INDEX_METADATA.title,
  description: BLOG_INDEX_METADATA.description,
  eyebrow: 'BuiltbyGSV field notes',
  heading: INSIGHTS_INTRO.heading,
  intro: INSIGHTS_INTRO.lead,
  sections: [
    { heading: 'How these guides are written', paragraphs: INSIGHTS_INTRO.paragraphs },
    ...groupPostsByTopic(blogPosts).map((group) => ({
      heading: group.heading,
      // Mirrors the rendered cards: topic summary, then each guide's title and excerpt.
      paragraphs: [group.summary, ...group.posts.map((post) => `${post.title} (${post.readTime}): ${post.excerpt}`)],
      links: group.posts.map((post) => ({ label: post.title, href: post.path })),
    })),
  ],
};

const blogRenderPages: RenderPage[] = blogPosts.map((post) => ({
  path: post.path,
  title: post.seoTitle,
  description: post.description,
  eyebrow: `${post.category} · ${post.readTime}`,
  heading: post.title,
  intro: post.excerpt,
  sections: [
    { heading: 'The short answer', paragraphs: [post.takeaway] },
    ...post.sections.map((section) => ({ heading: section.heading, paragraphs: section.paragraphs, bullets: section.bullets })),
    ...(post.faqs?.length ? [{ heading: 'Frequently asked questions', paragraphs: post.faqs.map((faq) => `${faq.question} ${faq.answer}`) }] : []),
    ...(post.related?.length ? [{ heading: 'Related BuiltbyGSV pages', links: post.related.map((link) => ({ label: link.label, href: link.path })) }] : []),
    ...(post.sources?.length ? [{ heading: 'Sources and project links', links: post.sources.map((source) => ({ label: source.label, href: source.url })) }] : []),
    // Mirrors "Continue reading" on the rendered page: guides link to each other,
    // not only back to /insights.
    { heading: 'Continue reading', links: relatedBlogPosts(post).map((related) => ({ label: related.title, href: related.path })) },
  ],
  schemaNodes: createBlogPostSchema(post) as Record<string, unknown>[],
}));

/** City spoke pages: one distinct service intent each. */
const serviceAreaRenderPages: RenderPage[] = serviceAreaPages.map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  eyebrow: `${page.region} · ${page.eyebrow}`,
  heading: page.h1,
  intro: page.answer,
  sections: [
    {
      heading: `${page.serviceName} work in ${page.city}, itemised`,
      paragraphs: [page.intro],
      bullets: page.deliverables.map((item) => `${item.title}: ${item.detail}`),
    },
    {
      heading: `Why ${page.city} changes the build`,
      paragraphs: [
        `Context that applies to ${page.city}${page.alternateCity ? ` and ${page.alternateCity}` : ''} specifically, rather than generic service copy.`,
      ],
      bullets: page.localContext,
    },
    {
      heading: 'Indicative investment',
      paragraphs: ['Ranges rather than one number, because scope is what moves the price. The scoping conversation is free.'],
      bullets: page.priceBands.map((band) => `${band.name}: ${band.range}. ${band.fits}`),
    },
    { heading: 'Relevant experience', paragraphs: [page.proof] },
    {
      heading: 'Common questions',
      paragraphs: page.faqs.map((faq) => `${faq.question} ${faq.answer}`),
    },
    {
      heading: 'Related pages',
      paragraphs: ['Other services and guides relevant to this project.'],
      bullets: page.related.map((link) => `${link.label}: ${SITE_URL}${link.path}`),
    },
  ],
  schemaNodes: createServiceAreaSchema(page) as Record<string, unknown>[],
}));

/** Pricing, FAQ and comparison pages. */
const contentRenderPages: RenderPage[] = contentPages.map((page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  eyebrow: page.eyebrow,
  heading: page.h1,
  intro: page.answer,
  sections: [
    { heading: 'Overview', paragraphs: [page.intro] },
    ...page.sections.map((section) => ({
      heading: section.heading,
      paragraphs: section.paragraphs,
      bullets: section.bullets,
    })),
    {
      heading: 'Common questions',
      paragraphs: page.faqs.map((faq) => `${faq.question} ${faq.answer}`),
    },
    {
      heading: 'Related pages',
      paragraphs: ['Where to go next.'],
      bullets: page.related.map((link) => `${link.label}: ${SITE_URL}${link.path}`),
    },
  ],
  schemaNodes: createContentPageSchema(page) as Record<string, unknown>[],
}));

/** The student free-tools list, linked from the reel's DM auto-reply. */
const studentRenderPage: RenderPage = {
  path: STUDENT_PAGE.path,
  title: STUDENT_PAGE.title,
  description: STUDENT_PAGE.description,
  eyebrow: STUDENT_PAGE.tag,
  heading: STUDENT_PAGE.headline,
  intro: STUDENT_PAGE.tip,
  image: { url: `${SITE_URL}${STUDENT_PAGE.image.path}`, alt: STUDENT_PAGE.image.alt },
  sections: [
    ...STUDENT_TOOLS.map((tool) => ({
      heading: tool.name,
      paragraphs: [
        `${tool.gets} Eligibility: ${tool.eligibility}. Official link: ${tool.url}`,
        ...(tool.caveat ? [`The catch: ${tool.caveat}`] : []),
        ...(tool.tip ? [tool.tip] : []),
      ],
      bullets: tool.steps,
    })),
    { heading: 'More in the GitHub Student Developer Pack', bullets: PACK_EXTRAS },
    { heading: 'Common questions', paragraphs: STUDENT_FAQS.map((faq) => `${faq.question} ${faq.answer}`) },
    {
      heading: 'Sources',
      paragraphs: [`Last checked ${LAST_CHECKED}. Offers change; the official pages are the source of truth.`],
      bullets: STUDENT_SOURCES.map((source) => `${source.label}: ${source.url}`),
    },
  ],
  schemaNodes: createStudentPageSchema(),
};

const allRenderPages = [
  ...appPages,
  ...projectPages,
  ...locationRenderPages,
  ...serviceAreaRenderPages,
  ...contentRenderPages,
  blogIndex,
  ...blogRenderPages,
  studentRenderPage,
];

for (const page of allRenderPages) {
  await writeRoute(page);
}

const notFoundPage: RenderPage = {
  path: '/404',
  ...notFoundMetadata,
  eyebrow: 'Error 404 · route missing',
  heading: 'This route never made it into production.',
  intro: 'The address may be old, mistyped or moved. Use the links below to return to working pages on BuiltbyGSV.',
  sections: [{
    heading: 'Try a working route',
    bullets: ['Browse web, software and AI projects', 'Review BuiltbyGSV services', 'Read practical website guides', 'Contact BuiltbyGSV about a project'],
  }],
};
await writeFile(resolve(distDir, '404.html'), renderDocument(notFoundPage, { noindex: true }));

/** The DevDay event page is shared by QR code only, so it stays out of search and the sitemap. */
const devDayPage: RenderPage = {
  path: DEVDAY_PAGE.path,
  title: DEVDAY_PAGE.title,
  description: DEVDAY_PAGE.description,
  eyebrow: 'DevDay',
  heading: 'Great to meet you. Let’s stay in touch.',
  intro: DEVDAY_PAGE.description,
  sections: [],
};
await mkdir(resolve(distDir, 'devday'), { recursive: true });
await writeFile(resolve(distDir, 'devday', 'index.html'), renderDocument(devDayPage, { noindex: true }));
const tourPage: RenderPage = {
  path: TOUR_PAGE.path,
  title: TOUR_PAGE.title,
  description: TOUR_PAGE.description,
  eyebrow: 'Tour',
  heading: TOUR_PAGE.title,
  intro: TOUR_PAGE.description,
  sections: [],
};
await mkdir(resolve(distDir, 'tour'), { recursive: true });

/** Gives a page its own home-screen app identity: manifest, icon, name and colour. */
const withHomeApp = (html: string, app: { manifest: string; icon: string; title: string; theme: string }) => html
  .replace('<link rel="manifest" href="/site.webmanifest" />', `<link rel="manifest" href="${app.manifest}" />`)
  .replace('<link rel="apple-touch-icon" href="/icon-192.png" />', `<link rel="apple-touch-icon" href="${app.icon}" />`)
  .replace('<meta name="theme-color" content="#0F8B75" />', `<meta name="theme-color" content="${app.theme}" />`)
  .replace('</head>', `  <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="${app.title}" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  </head>`);
await writeFile(resolve(distDir, 'tour', 'index.html'), withHomeApp(renderDocument(tourPage, { noindex: true }), HOME_APPS['/tour']));
const connectPage: RenderPage = {
  path: CONNECT_PAGE.path,
  title: CONNECT_PAGE.title,
  description: CONNECT_PAGE.description,
  eyebrow: 'Connect',
  heading: 'Connect with BuiltbyGSV on LinkedIn and X',
  intro: CONNECT_PAGE.description,
  sections: [],
};
await mkdir(resolve(distDir, 'connect'), { recursive: true });
await writeFile(resolve(distDir, 'connect', 'index.html'), withHomeApp(renderDocument(connectPage, { noindex: true }), HOME_APPS['/connect']));

/**
 * Sitemap and llms.txt are generated from the same page list that was just
 * rendered, so a new page cannot be published without appearing in both. The
 * previous hand-maintained sitemap could silently drift out of date.
 */
const CHANGE_FREQUENCY: { match: (path: string) => boolean; freq: string; priority: string }[] = [
  { match: (path) => path === '/', freq: 'weekly', priority: '1.0' },
  { match: (path) => path === '/insights', freq: 'weekly', priority: '0.8' },
  { match: (path) => path.startsWith('/insights/'), freq: 'monthly', priority: '0.7' },
  { match: (path) => path.startsWith('/projects/'), freq: 'monthly', priority: '0.7' },
  { match: (path) => path.startsWith('/compare/'), freq: 'yearly', priority: '0.6' },
  { match: () => true, freq: 'monthly', priority: '0.8' },
];

/**
 * Last date the shared page shell (navigation, footer, copy blocks) changed. Pages
 * without their own date use it, so every URL carries a lastmod. Bump it whenever a
 * change touches every page, and only then, so Google can keep trusting it.
 */
const SITE_CONTENT_UPDATED = '2026-12-06';

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...allRenderPages.map((page) => {
    const rule = CHANGE_FREQUENCY.find((entry) => entry.match(page.path))!;
    // A page-specific date is only used when it is newer than the shared shell.
    const own =
      blogPosts.find((post) => post.path === page.path)?.updated ??
      (page.path === STUDENT_PAGE.path ? STUDENT_PAGE.updated :
        page.path === '/trust' ? BUSINESS_REGISTRATION.reviewedDate :
        page.path === '/careers' ? CAREERS.map(role => role.datePosted).sort().at(-1) :
        CAREERS.find(role => careerPath(role) === page.path)?.datePosted);
    const lastmod = own && own > SITE_CONTENT_UPDATED ? own : SITE_CONTENT_UPDATED;
    return [
      '  <url>',
      `    <loc>${SITE_URL}${page.path === '/' ? '/' : page.path}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      `    <changefreq>${rule.freq}</changefreq>`,
      `    <priority>${rule.priority}</priority>`,
      ...(page.image ? [`    <image:image><image:loc>${escapeHtml(page.image.url)}</image:loc></image:image>`] : []),
      '  </url>',
    ].join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

// dist is what ships; public keeps the repo copy in sync for the route tests.
await writeFile(resolve(distDir, 'sitemap.xml'), sitemapXml);
await writeFile(resolve('public', 'sitemap.xml'), sitemapXml);

/**
 * llms.txt gives answer engines a clean map of the site. ChatGPT, Perplexity and
 * Claude read it; Google states it needs no such file and ignores it harmlessly.
 */
const llmsTxt = [
  '# BuiltbyGSV',
  '',
  '> BuiltbyGSV is a Product & AI Engineering Studio.',
  '> It builds websites, custom business software, AI features and workflow automation for clients in',
  '> Karaikal, Thanjavur and Bengaluru, and remotely across India. It is a remote studio with no walk-in',
  '> office and no Google Business Profile listing.',
  '',
  `Contact: admin@builtbygsv.in | +91-74488-65095 | ${SITE_URL}/contact`,
  '',
  '## Business registration and evidence',
  `Enterprise: ${BUSINESS_REGISTRATION.enterpriseName}. Udyam: ${BUSINESS_REGISTRATION.udyamNumber}. GSTIN: ${BUSINESS_REGISTRATION.gstin}.`,
  `- [Business registration and dated website audits](${SITE_URL}/trust): Official verification routes, project scope and Lighthouse lab reports. Registration is not a government endorsement; lab scores are not search rankings.`,
  '',
  '## Careers',
  ...CAREERS.map(role => `- [${role.title}](${SITE_URL}${careerPath(role)}): ${role.duration} internship, ${role.location}. ${role.description} Apply to admin@builtbygsv.in.`),
  '',
  '## Services',
  ...Object.values(SERVICES).map(
    (service) => `- [${service.title}](${SITE_URL}${servicePaths[service.id]}): ${service.description}`,
  ),
  '',
  '## Locations',
  ...locationPages.map((page) => `- [${page.title}](${SITE_URL}${page.path}): ${page.description}`),
  '',
  '## Service areas',
  ...serviceAreaPages.map((page) => `- [${page.title}](${SITE_URL}${page.path}): ${page.answer}`),
  '',
  '## Reference',
  ...contentPages.map((page) => `- [${page.title}](${SITE_URL}${page.path}): ${page.answer}`),
  '',
  '## Case studies',
  ...PROJECTS.map(
    (project) => `- [${project.title}](${SITE_URL}/projects/${project.id}): ${project.description}`,
  ),
  '',
  '## Guides',
  ...blogPosts.map((post) => `- [${post.title}](${SITE_URL}${post.path}): ${post.description}`),
  '',
  '## Resources',
  `- [Free tools for college students in India](${SITE_URL}${STUDENT_PAGE.path}): ${STUDENT_PAGE.description}`,
  '',
].join('\n');

await writeFile(resolve(distDir, 'llms.txt'), llmsTxt);
await writeFile(resolve('public', 'llms.txt'), llmsTxt);

console.log(
  `Prerendered ${allRenderPages.length} pages (${appPages.length} app, ${projectPages.length} project, ${locationRenderPages.length} location hub, ${serviceAreaRenderPages.length} service area, ${contentRenderPages.length} reference, ${blogRenderPages.length + 1} insight, 1 resource) plus a custom 404, sitemap.xml and llms.txt.`,
);
