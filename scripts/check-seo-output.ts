import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { SITE_URL } from '../src/seo.ts';
import { OPEN_CAREERS, ARCHIVED_CAREERS, careerPath } from '../src/data/careers.ts';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.ok(urls.length > 0, 'Sitemap must contain public pages');
assert.equal(new Set(urls).size, urls.length, 'Sitemap contains duplicate pages');
const knownPaths = new Set(urls.map(url => new URL(url).pathname));
assert.ok(!knownPaths.has('/projects/v2-productions') && !knownPaths.has('/projects/neon-rail'), 'Removed projects must stay outside search inventory');
const titles = new Set<string>();
for (const url of urls) {
  const path = new URL(url).pathname;
  assert.equal(new URL(url).origin, SITE_URL);
  const html = await readFile(resolve('dist', `.${path}`, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /V² Productions|Neon Rail/, `${path}: removed project content is still published`);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.equal(canonicals.length, 1, `${path}: expected one canonical`);
  assert.equal(canonicals[0][1], url, `${path}: wrong canonical`);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, `${path}: sitemap page is noindex`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `${path}: missing title`);
  assert.ok(!titles.has(title), `${path}: duplicate title`);
  titles.add(title);
  assert.match(html, /<meta name="description" content="[^"]+"/, `${path}: missing description`);
  assert.match(html, /<h1\b/, `${path}: missing initial HTML heading`);
  const graph = JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
  const nodes = graph['@graph'] as { '@id'?: string; '@type'?: string }[];
  const ids = nodes.flatMap(node => node['@id'] ? [node['@id']] : []);
  assert.equal(new Set(ids).size, ids.length, `${path}: duplicate structured-data identifiers`);
  if (path !== '/') assert.ok(nodes.some(node => node['@type'] === 'BreadcrumbList'), `${path}: missing breadcrumbs`);
  for (const link of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const target = new URL(link[1].replaceAll('&amp;', '&'), SITE_URL);
    if (target.origin !== SITE_URL || target.pathname.startsWith('/audits/') || /\.[a-z0-9]+$/i.test(target.pathname)) continue;
    assert.ok(knownPaths.has(target.pathname) || ['/tour', '/connect', '/devday'].includes(target.pathname), `${path}: broken internal link ${link[1]}`);
  }
}
for (const path of ARCHIVED_CAREERS.map(careerPath)) {
  const html = await readFile(resolve('dist', `.${path}`, 'index.html'), 'utf8');
  assert.match(html, /Applications are closed/);
  assert.doesNotMatch(html, /JobPosting|Apply by email/i);
  assert.match(html, /<meta name="robots" content="noindex, follow"/);
}
for (const role of OPEN_CAREERS) {
  const path = careerPath(role);
  assert.ok(knownPaths.has(path));
  const html = await readFile(resolve('dist', `.${path}`, 'index.html'), 'utf8');
  assert.match(html, /Unpaid/i);
  assert.match(html, /hr@builtbygsv.in/);
  assert.match(html, /9 am–6 pm IST/);
  assert.match(html, /3 months|three-month/i);
  assert.doesNotMatch(html, /6 months|six-month/i);
  const graph = JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
  const job = graph["@graph"].find((node: { "@type": string }) => node["@type"] === "JobPosting");
  assert.ok(job && job.title === role.title && /unpaid/i.test(job.description));
  assert.equal(job.datePosted, role.datePosted);
  assert.match(job.description, /9 am–6 pm IST/);
  assert.match(job.description, /3 months/);
  assert.equal(job.employmentType, 'INTERN');
  assert.equal(job.jobLocationType, 'TELECOMMUTE');
  assert.equal(job.applicantLocationRequirements.name, 'India');
  assert.equal(job.directApply, true);
  assert.ok(!job.validThrough && !job.baseSalary && !job.jobLocation);
  assert.match(html, /<meta property="og:title" content="[^"]+Unpaid Internship/);
  assert.match(html, /<meta name="twitter:title" content="[^"]+Unpaid Internship/);
}
assert.ok(!ARCHIVED_CAREERS.some(role => knownPaths.has(careerPath(role))));
const work = await readFile('dist/projects/index.html', 'utf8');
assert.match(work, /<a href="https:\/\/www\.builtbygsv\.in\/projects\/s4skillup"/, 'Case studies need crawlable links before JavaScript runs');
const trust = await readFile('dist/trust/index.html', 'utf8');
const servicePaths = ['/services/web-development', '/services/custom-software-development', '/services/ai-solutions', '/services/automation'];
for (const source of ['dist/index.html', 'dist/services/index.html']) {
  const html = await readFile(source, 'utf8');
  for (const path of servicePaths) assert.ok(html.includes(`href="${path}"`), `${source}: missing crawlable service link ${path}`);
}
const skillup = await readFile('dist/projects/s4skillup/index.html', 'utf8');
assert.ok(skillup.includes('href="https://s4skillup.com"'), 'S4SkillUp needs its live evidence link in initial HTML');
assert.ok(skillup.includes('href="/services/custom-software-development"'), 'S4SkillUp needs a crawlable related service');
await readFile('dist/og/projects/s4skillup.jpg');
assert.doesNotMatch(trust, /Neon Rail/, 'Personal experiments do not belong in business evidence');
assert.match(trust, /34EAMPG8995J1ZV/);
assert.match(trust, /UDYAM-PY-01-0011724/);
assert.ok(!urls.some(url => /\/audits\//.test(url)), 'Raw reports should stay outside the sitemap');
console.log(`Verified SEO output for ${urls.length} public pages: canonicals, titles, descriptions, HTML links, structured data and sitemap.`);
