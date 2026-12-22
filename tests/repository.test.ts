import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { blogPosts } from '../src/blog';
import { blogRouteMetadata, getBlogRoute } from '../src/blogRoutes';
import { PROJECTS } from '../src/data/mockData';
import { CAREERS, OPEN_CAREERS, ARCHIVED_CAREERS, APPLICATION_EMAIL, careerEmail, careerPath, getCareerFromPath } from '../src/data/careers';
import { brandEntity } from '../src/seo';
import {
  appRouteMetadata,
  getAppRouteMetadata,
  getProjectFromPath,
  getScreenFromPath,
} from '../src/routes';
import { contentPages, getContentPage } from '../src/contentPages';
import {
  createContentPageSchema,
  createOrganizationSchema,
  createServiceAreaSchema,
  locationPages,
  SITE_URL,
} from '../src/seo';
import { getServiceAreaPage, serviceAreaPages } from '../src/serviceAreas';
import { STUDENT_FAQS, STUDENT_PAGE, STUDENT_TOOLS, createStudentPageSchema } from '../src/content/studentTools';

test('project routes are unique, canonical, and resolve to their project', () => {
  const ids = PROJECTS.map((project) => project.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const project of PROJECTS) {
    const path = `/projects/${project.id}`;
    assert.equal(getProjectFromPath(path), project);
    assert.equal(getProjectFromPath(`${path}/`), project);
    assert.equal(getScreenFromPath(path), 'project-detail');
    assert.equal(getAppRouteMetadata(path).title, project.detailData?.seoTitle ?? `${project.title} Case Study | BuiltbyGSV`);
  }
});

test('confirmed internship roles have routes, active three-month terms and the business application address', () => {
  assert.deepEqual(OPEN_CAREERS.map(role => role.title), ['UI/UX Design Intern', 'Software Development Intern']);
  assert.equal(brandEntity.email, 'admin@builtbygsv.in');
  for (const role of CAREERS) {
    assert.equal(role.duration, OPEN_CAREERS.some(open => open.id === role.id) ? '3 months' : '6 months');
    assert.equal(getScreenFromPath(careerPath(role)), 'careers');
    assert.equal(getCareerFromPath(`${careerPath(role)}/`), role);
    assert.ok(getAppRouteMetadata(careerPath(role)).title.includes(role.title));
    const application = new URL(careerEmail(role));
    assert.equal(application.protocol, 'mailto:');
    assert.equal(application.pathname, APPLICATION_EMAIL);
    assert.ok(application.searchParams.get('subject')?.includes(role.title));
  }
  assert.equal(getScreenFromPath('/careers/unknown-role'), 'not-found');
});

test('unknown project slugs do not silently resolve to a different project', () => {
  assert.equal(getProjectFromPath('/projects/does-not-exist'), null);
  assert.equal(getScreenFromPath('/projects/does-not-exist'), 'not-found');
  assert.equal(getScreenFromPath('/missing-page'), 'not-found');
});

test('blog route metadata is derived from the rendered blog content', () => {
  assert.deepEqual(
    blogRouteMetadata,
    blogPosts.map(({ path, title, seoTitle, description, published, updated }) =>
      ({ path, title, seoTitle, description, published, updated })),
    'src/blogManifest.ts is stale: run npx tsx scripts/gen-blog-manifest.ts',
  );
  for (const post of blogPosts) assert.equal(getBlogRoute(`${post.path}/`)?.title, post.title);
});

test('sitemap contains every public route and no stale project routes', async () => {
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  const actual = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedPaths = new Set([
    ...Object.keys(appRouteMetadata).filter(path => !ARCHIVED_CAREERS.some(role => careerPath(role) === path)),
    ...PROJECTS.map((project) => `/projects/${project.id}`),
    ...locationPages.map((page) => page.path),
    ...serviceAreaPages.map((page) => page.path),
    ...contentPages.map((page) => page.path),
    '/insights',
    ...blogPosts.map((post) => post.path),
    STUDENT_PAGE.path,
  ]);
  const expected = [...expectedPaths].map((path) => `${SITE_URL}${path === '/' ? '/' : path}`);

  assert.deepEqual(actual.sort(), expected.sort());
});

test('prerender uses source content and emits a custom noindex 404', async () => {
  const prerender = await readFile(new URL('../scripts/prerender.ts', import.meta.url), 'utf8');
  assert.match(prerender, /PROJECTS\.map/);
  assert.match(prerender, /blogPosts\.map/);
  assert.match(prerender, /locationPages\.map/);
  assert.match(prerender, /404\.html/);
  assert.match(prerender, /noindex, follow/);
});

test('contact is indexable while the error page stays out of the sitemap', async () => {
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.ok(sitemap.includes(`<loc>${SITE_URL}/contact</loc>`));
  assert.ok(!sitemap.includes(`<loc>${SITE_URL}/404</loc>`));
  assert.equal(getScreenFromPath('/contact'), 'contact');
});

test('deployment configuration applies the expected baseline security headers', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const globalHeaders = new Map(
    config.headers.find((entry: { source: string }) => entry.source === '/(.*)').headers
      .map((header: { key: string; value: string }) => [header.key, header.value]),
  );
  for (const header of [
    'Content-Security-Policy',
    'Cross-Origin-Opener-Policy',
    'Permissions-Policy',
    'Referrer-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options',
    'X-Frame-Options',
  ]) {
    assert(globalHeaders.has(header), `Missing ${header}`);
  }

  const policy = String(globalHeaders.get('Content-Security-Policy'));
  const directives = policy.split(';').map(part => part.trim().split(/\s+/));
  assert.deepEqual(directives.find(([name]) => name === 'script-src'), [
    'script-src', "'self'", 'https://static.cloudflareinsights.com',
  ]);
  // Cloudflare posts to the proxied site's own /cdn-cgi/rum endpoint.
  assert.ok(directives.find(([name]) => name === 'connect-src')?.includes("'self'"));
});

test('organization schema has stable, internally referenced entities', () => {
  const schema = createOrganizationSchema();
  const ids = new Set(schema['@graph'].map((entity) => entity['@id']));
  assert(ids.has(`${SITE_URL}/#organization`));
  assert(ids.has(`${SITE_URL}/#professional-service`));
  const serialized = JSON.stringify(schema);
  assert(!/guru/i.test(serialized), 'Schema must describe the company, not an individual');
  assert(!serialized.includes('"Person"'), 'No Person entity: BuiltbyGSV is presented as a company');
  assert(ids.has(`${SITE_URL}/#website`));
});

test('every public path is unique across every page collection', () => {
  const paths = [
    ...Object.keys(appRouteMetadata),
    ...PROJECTS.map((project) => `/projects/${project.id}`),
    ...locationPages.map((page) => page.path),
    ...serviceAreaPages.map((page) => page.path),
    ...contentPages.map((page) => page.path),
    ...blogPosts.map((post) => post.path),
    STUDENT_PAGE.path,
  ];
  assert.equal(new Set(paths).size, paths.length, 'two pages claim the same path');
});

test('titles and descriptions are unique so pages do not cannibalise each other', () => {
  const titles = [
    ...Object.values(appRouteMetadata).map((meta) => meta.title),
    ...locationPages.map((page) => page.title),
    ...serviceAreaPages.map((page) => page.title),
    ...contentPages.map((page) => page.title),
    ...blogPosts.map((post) => post.seoTitle),
    STUDENT_PAGE.title,
  ];
  assert.equal(new Set(titles).size, titles.length, 'duplicate title tag');

  const descriptions = [
    ...Object.values(appRouteMetadata).map((meta) => meta.description),
    ...locationPages.map((page) => page.description),
    ...serviceAreaPages.map((page) => page.description),
    ...contentPages.map((page) => page.description),
    ...blogPosts.map((post) => post.description),
    STUDENT_PAGE.description,
  ];
  assert.equal(new Set(descriptions).size, descriptions.length, 'duplicate meta description');
});

test('service-area and content pages resolve from their own path, with or without a trailing slash', () => {
  for (const page of serviceAreaPages) {
    assert.equal(getServiceAreaPage(page.path), page);
    assert.equal(getServiceAreaPage(`${page.path}/`), page);
    assert.equal(getScreenFromPath(page.path), 'not-found', 'spokes are not app screens');
  }
  for (const page of contentPages) {
    assert.equal(getContentPage(page.path), page);
    assert.equal(getContentPage(`${page.path}/`), page);
  }
});

test('every internal link on a new page points at a page that exists', () => {
  const known = new Set([
    ...Object.keys(appRouteMetadata),
    ...PROJECTS.map((project) => `/projects/${project.id}`),
    ...locationPages.map((page) => page.path),
    ...serviceAreaPages.map((page) => page.path),
    ...contentPages.map((page) => page.path),
    ...blogPosts.map((post) => post.path),
    STUDENT_PAGE.path,
    '/insights',
  ]);
  for (const page of [...serviceAreaPages, ...contentPages]) {
    for (const link of page.related) {
      assert.ok(known.has(link.path), `${page.path} links to missing page ${link.path}`);
    }
  }
  for (const post of blogPosts) {
    for (const link of post.related ?? []) {
      assert.ok(known.has(link.path), `${post.path} links to missing page ${link.path}`);
    }
    for (const source of post.sources ?? []) {
      assert.match(source.url, /^https:\/\//, `${post.path} cites a non-https source`);
    }
  }
});

test('every spoke is reachable from its city hub, so none are orphaned', () => {
  const hubs = new Set(locationPages.map((page) => page.path));
  for (const page of serviceAreaPages) {
    assert.ok(
      hubs.has(`/web-software-developer-${page.citySlug}`),
      `${page.path} has no city hub to be linked from`,
    );
  }
});

test('answer blocks stay in the extractable length range for AI engines', () => {
  for (const page of [...serviceAreaPages, ...contentPages]) {
    const words = page.answer.trim().split(/\s+/).length;
    assert.ok(words >= 35 && words <= 90, `${page.path} answer block is ${words} words`);
  }
});

test('FAQ and breadcrumb schema is emitted for every new page', () => {
  for (const page of serviceAreaPages) {
    const nodes = createServiceAreaSchema(page);
    const types = nodes.map((node) => node['@type']);
    assert.deepEqual(types, ['Service', 'FAQPage', 'BreadcrumbList']);

    const faq = nodes[1] as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.equal(faq.mainEntity.length, page.faqs.length);
    assert.ok(page.faqs.length >= 3, `${page.path} needs at least 3 FAQs to be worth marking up`);

    const breadcrumb = nodes[2] as { itemListElement: { position: number }[] };
    assert.deepEqual(
      breadcrumb.itemListElement.map((item) => item.position),
      [1, 2, 3],
    );
  }
  for (const page of contentPages) {
    const types = createContentPageSchema(page).map((node) => node['@type']);
    assert.deepEqual(types, ['FAQPage', 'BreadcrumbList']);
  }
});

test('no page claims a street address the studio cannot verify', () => {
  // BuiltbyGSV is remote with no verifiable premises. A PostalAddress carrying a
  // streetAddress or postalCode would be a fabricated local signal.
  const schema = JSON.stringify(createOrganizationSchema());
  assert.doesNotMatch(schema, /streetAddress/);
  assert.doesNotMatch(schema, /postalCode/);
  assert.doesNotMatch(schema, /"@type":"LocalBusiness"/);

  const serviceSchema = JSON.stringify(serviceAreaPages.map(createServiceAreaSchema));
  assert.doesNotMatch(serviceSchema, /streetAddress/);
});

test('review schema is only claimed when real testimonials exist', async () => {
  const { testimonials } = await import('../src/contentPages');
  const source = await readFile(new URL('../src/SiteRouter.tsx', import.meta.url), 'utf8');
  if (testimonials.length === 0) {
    assert.doesNotMatch(source, /aggregateRating|"Review"/);
  }
});

test('prerender emits the new page collections, sitemap and llms.txt from source', async () => {
  const prerender = await readFile(new URL('../scripts/prerender.ts', import.meta.url), 'utf8');
  assert.match(prerender, /serviceAreaPages\.map/);
  assert.match(prerender, /contentPages\.map/);
  assert.match(prerender, /sitemap\.xml/);
  assert.match(prerender, /llms\.txt/);
});

test('canonical host matches the host that actually serves 200, on every surface', async () => {
  // The apex 308-redirects to www on Vercel. If SITE_URL ever points at the
  // redirecting host again, every canonical, sitemap <loc> and robots.txt entry
  // names a URL that redirects, and Google refuses to index any of them
  // ("Redirect error"). This guards the whole 40-page set.
  assert.equal(SITE_URL, 'https://www.builtbygsv.in');
  assert.doesNotMatch(SITE_URL, /\/$/, 'SITE_URL must not end in a slash');

  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    assert.ok(loc.startsWith(`${SITE_URL}/`), `sitemap entry is not on the canonical host: ${loc}`);
  }

  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
  assert.match(robots, new RegExp(`Sitemap: ${SITE_URL}/sitemap\.xml`));
});

test('no source file hardcodes the bare apex domain', async () => {
  for (const file of ['../index.html', '../vercel.json', '../src/data/mockData.ts', '../src/seo.ts']) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    // Match builtbygsv.in only when not already preceded by "www."
    assert.doesNotMatch(source, /https:\/\/(?!www\.)builtbygsv\.in/, `${file} references the apex host`);
  }
});

test('student tools page links only to official https pages and fits search snippets', () => {
  const official = ['github.com', 'nc.me', 'adobe.com', 'figma.com', 'notion.com', 'autodesk.com', 'google.com'];
  const ids = STUDENT_TOOLS.map((tool) => tool.id);
  assert.equal(new Set(ids).size, ids.length, 'two tools share an anchor id');
  for (const tool of STUDENT_TOOLS) {
    const url = new URL(tool.url);
    assert.equal(url.protocol, 'https:');
    assert.ok(official.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)), `${tool.id} links off an official domain: ${tool.url}`);
    assert.ok(url.hostname.endsWith(tool.host), `${tool.id} button names ${tool.host} but links to ${url.hostname}`);
    assert.equal(url.search, '', `${tool.id} carries a tracking query`);
    assert.ok(tool.steps.length >= 3, `${tool.id} needs claim steps`);
  }
  assert.ok(STUDENT_PAGE.title.length <= 65, 'title truncates in search');
  assert.ok(STUDENT_PAGE.description.length >= 110 && STUDENT_PAGE.description.length <= 160, `description is ${STUDENT_PAGE.description.length} chars`);
  assert.ok(STUDENT_FAQS.length >= 3);
  assert.deepEqual(createStudentPageSchema().map((node) => node['@type']), ['Article', 'FAQPage']);
});

test('public-facing source presents the company, not an individual', async () => {
  const { readdir } = await import('node:fs/promises');
  const { join } = await import('node:path');
  const walk = async (dir: string): Promise<string[]> => (await Promise.all(
    (await readdir(dir, { withFileTypes: true })).map((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    }),
  )).flat();
  const files = [
    ...(await walk('src')).filter((file) => /\.(tsx?|css)$/.test(file)),
    ...(await walk('scripts')).filter((file) => /\.(ts|mjs)$/.test(file)),
    'index.html',
    'public/llms.txt',
    'public/builtbygsv.vcf',
  ];
  for (const file of files) {
    // Existing account URLs (github.com/gurugsv7, linkedin.com/in/gurugsv) are the only allowed matches.
    const text = (await readFile(file, 'utf8'))
      .replace(/https?:\/\/(www\.)?github\.com\/gurugsv7[^\s'"`)]*/g, '')
      .replace(/https?:\/\/(www\.)?linkedin\.com\/in\/gurugsv\/?/g, '');
    assert.doesNotMatch(text, /guru|sabarivasan/i, `${file} mentions an individual instead of BuiltbyGSV`);
  }
});

test('blog posts have search-sized metadata and unique FAQ questions', () => {
  for (const post of blogPosts) {
    assert.ok(post.seoTitle.length <= 70, `${post.path}: seoTitle is ${post.seoTitle.length} characters`);
    assert.ok(post.description.length >= 70 && post.description.length <= 170, `${post.path}: description is ${post.description.length} characters`);
    const questions = (post.faqs ?? []).map((faq) => faq.question);
    assert.equal(new Set(questions).size, questions.length, `${post.path}: duplicate FAQ question`);
  }
});
