import { BusinessFooter } from './components/BusinessFooter';
import React, { lazy, Suspense, useEffect } from 'react';
import App from './App';
import { createStudentPageSchema, STUDENT_PAGE } from './content/studentTools';
import { CONNECT_PAGE, DEVDAY_PAGE, HOME_APPS, TOUR_PAGE } from './content/devday';

// Standalone pages load on demand so the main studio app ships a smaller first bundle.
const BlogArticlePage = lazy(() => import('./components/BlogContent').then((m) => ({ default: m.BlogArticlePage })));
const BlogIndexPage = lazy(() => import('./components/BlogContent').then((m) => ({ default: m.BlogIndexPage })));
const LocationHubPage = lazy(() => import('./components/LocationHubPage').then((m) => ({ default: m.LocationHubPage })));
const StudentToolsPage = lazy(() => import('./components/StudentToolsPage').then((m) => ({ default: m.StudentToolsPage })));
const ServiceAreaLandingPage = lazy(() => import('./components/ServiceAreaContent').then((m) => ({ default: m.ServiceAreaLandingPage })));
const StandaloneContentPage = lazy(() => import('./components/ServiceAreaContent').then((m) => ({ default: m.StandaloneContentPage })));
const ConnectPage = lazy(() => import('./components/ConnectPage').then((m) => ({ default: m.ConnectPage })));
const TourPage = lazy(() => import('./components/TourPage').then((m) => ({ default: m.TourPage })));
const DevDayPage = lazy(() => import('./components/DevDayPage').then((m) => ({ default: m.DevDayPage })));
const pageFallback = <div className="min-h-screen bg-[#F8F9FA]" />;
import { BLOG_INDEX_METADATA, getBlogRoute } from './blogRoutes';
import { getContentPage } from './contentPages';
import { APPLICATION_EMAIL, careerPath, getCareerFromPath, isOpenCareer } from './data/careers';
import { getServiceAreaPage } from './serviceAreas';
import {
  getAppRouteMetadata,
  getProjectFromPath,
  isKnownAppPath,
  normalizePath,
  notFoundMetadata,
} from './routes';
import {
  createContentPageSchema,
  createJobPostingSchema,
  createBlogPostSchema,
  createBreadcrumbSchema,
  createOrganizationSchema,
  createServiceAreaSchema,
  getLocationPage,
  SITE_URL,
} from './seo';

const blogIndexMetadata = BLOG_INDEX_METADATA;

export default function SiteRouter() {
  const [pathname, setPathname] = React.useState(window.location.pathname);
  const normalizedPath = normalizePath(pathname);
  const locationPage = getLocationPage(pathname);
  const serviceAreaPage = getServiceAreaPage(pathname);
  const contentPage = getContentPage(pathname);
  const blogPost = getBlogRoute(pathname);
  const project = getProjectFromPath(pathname);
  const isBlogIndex = pathname.replace(/\/$/, '') === '/insights';
  const appMetadata = getAppRouteMetadata(pathname);
  const isStudentPage = normalizedPath === STUDENT_PAGE.path;
  const isDevDayPage = normalizedPath === DEVDAY_PAGE.path;
  const isTourPage = normalizedPath === TOUR_PAGE.path;
  const isConnectPage = normalizedPath === CONNECT_PAGE.path;
  const isNotFound =
    normalizedPath === '/404' ||
    (!blogPost &&
      !isStudentPage &&
      !isDevDayPage &&
      !isTourPage &&
      !isConnectPage &&
      !isBlogIndex &&
      !locationPage &&
      !serviceAreaPage &&
      !contentPage &&
      !isKnownAppPath(pathname));

  // Tour and Connect install as their own home-screen apps.
  useEffect(() => {
    const app = HOME_APPS[normalizedPath];
    const setHead = (selector: string, attribute: string, value: string) => {
      document.head.querySelector(selector)?.setAttribute(attribute, value);
    };
    setHead('link[rel="manifest"]', 'href', app?.manifest ?? '/site.webmanifest');
    setHead('link[rel="apple-touch-icon"]', 'href', app?.icon ?? '/icon-192.png');
    setHead('meta[name="theme-color"]', 'content', app?.theme ?? '#0F8B75');
    if (app && !document.head.querySelector('meta[name="apple-mobile-web-app-title"]')) {
      for (const [name, content] of [['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-title', app.title]]) {
        const meta = document.createElement('meta');
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    }
  }, [normalizedPath]);

  useEffect(() => {
    const handleRouteChange = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  useEffect(() => {
    const metadata = blogPost
      ? { title: blogPost.seoTitle, description: blogPost.description }
      : isBlogIndex
        ? blogIndexMetadata
        : isStudentPage
          ? STUDENT_PAGE
          : isDevDayPage
            ? DEVDAY_PAGE
            : isTourPage
              ? TOUR_PAGE
              : isConnectPage
                ? CONNECT_PAGE
                : serviceAreaPage ?? contentPage ?? locationPage ?? appMetadata ?? notFoundMetadata;
    const pagePath =
      isNotFound
        ? '/404'
        : blogPost?.path ??
          (isBlogIndex
            ? '/insights'
            : serviceAreaPage?.path ?? contentPage?.path ?? locationPage?.path ?? normalizePath(pathname));
    const canonicalUrl = `${SITE_URL}${pagePath}`;
    const career = getCareerFromPath(pagePath);
    const closedCareer = Boolean(career && !isOpenCareer(career));
    const isCareersPreview = pagePath.startsWith('/careers') && window.location.hostname !== new URL(SITE_URL).hostname;

    document.title = metadata.title;

    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = value;
    };

    setMeta('meta[name="description"]', 'name', 'description', metadata.description);
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isNotFound || isDevDayPage || isTourPage || isConnectPage || closedCareer || isCareersPreview
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    setMeta('meta[property="og:title"]', 'property', 'og:title', metadata.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', metadata.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:type"]', 'property', 'og:type', blogPost || isStudentPage ? 'article' : 'website');
    const socialImage =
      project?.detailData?.publicImageUrl ??
      (isStudentPage ? `${SITE_URL}${STUDENT_PAGE.image.path}` : `${SITE_URL}/og-cover.png`);
    setMeta('meta[property="og:image"]', 'property', 'og:image', socialImage);
    setMeta('meta[property="og:image:type"]', 'property', 'og:image:type', socialImage.endsWith('.jpg') ? 'image/jpeg' : 'image/png');
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', project ? `${project.title} by BuiltbyGSV: ${project.subtitle}` : isStudentPage ? STUDENT_PAGE.image.alt : 'BuiltbyGSV - Product & AI Engineering Studio');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImage);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
    const alternate = document.head.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="en-IN"]');
    if (alternate) alternate.href = canonicalUrl;

    const schemaElement = document.getElementById('structured-data');
    if (!schemaElement) return;

    const schema = createOrganizationSchema();
    if (career && isOpenCareer(career) && !isCareersPreview) schema['@graph'].push(createJobPostingSchema({ ...career, path: careerPath(career), applicationEmail: APPLICATION_EMAIL, unpaid: true }) as never);
    if (!isNotFound) {
      schema['@graph'].push({
        '@type': isBlogIndex ? 'CollectionPage' : normalizedPath === '/contact' ? 'ContactPage' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        name: metadata.title,
        description: metadata.description,
        url: canonicalUrl,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en-IN',
      } as never);
    }
    if (locationPage) {
      schema['@graph'].push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: `Website and Software Development in ${locationPage.city}`,
        serviceType: ['Web Development', 'Custom Software Development'],
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'City', name: locationPage.city },
        url: canonicalUrl,
      } as never);
    }
    if (serviceAreaPage) {
      for (const node of createServiceAreaSchema(serviceAreaPage)) {
        schema['@graph'].push(node as never);
      }
    }
    if (contentPage) {
      for (const node of createContentPageSchema(contentPage)) {
        schema['@graph'].push(node as never);
      }
    }
    if (isStudentPage) {
      for (const node of createStudentPageSchema()) {
        schema['@graph'].push(node as never);
      }
    }
    // Article schema needs the full text (FAQs, word count), which lives in the blog
    // chunk. Crawlers already get it from the prerendered HTML; the SPA adds it once loaded.
    let cancelled = false;
    if (blogPost) {
      void import('./blog').then(({ blogPosts }) => {
        const fullPost = blogPosts.find((post) => post.path === blogPost.path);
        if (cancelled || !fullPost) return;
        for (const node of createBlogPostSchema(fullPost)) schema['@graph'].push(node as never);
        schemaElement.textContent = JSON.stringify(schema);
      });
    }
    if (project) {
      schema['@graph'].push({
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#creative-work`,
        name: project.title,
        headline: project.detailData?.seoTitle ?? `${project.title} Case Study`,
        description: project.detailData?.seoDescription ?? project.description,
        url: canonicalUrl,
        image: project.detailData?.publicImageUrl ?? `${SITE_URL}/og-cover.png`,
        creator: { '@id': `${SITE_URL}/#organization` },
        provider: { '@id': `${SITE_URL}/#organization` },
        dateCreated: project.year,
        keywords: [...project.tags, project.category, 'BuiltbyGSV'],
        inLanguage: 'en-IN',
      } as never);
    }
    if (!isNotFound && normalizedPath !== '/' && !serviceAreaPage && !contentPage && !isStudentPage) {
      const segments = normalizedPath.split('/').filter(Boolean);
      schema['@graph'].push(createBreadcrumbSchema(canonicalUrl, [
        { path: '/', label: 'Home' },
        ...segments.map((segment, index) => ({
          path: `/${segments.slice(0, index + 1).join('/')}`,
          label: index === segments.length - 1 ? metadata.title : segment.replaceAll('-', ' '),
        })),
      ]) as never);
    }
    const serviceNames: Record<string, string> = {
      '/services/web-development': 'Website Development',
      '/services/custom-software-development': 'Custom Software Development',
      '/services/ai-solutions': 'AI Solutions and Agent Development',
      '/services/automation': 'Business Automation and Integrations',
    };
    if (serviceNames[normalizedPath]) {
      schema['@graph'].push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: serviceNames[normalizedPath],
        description: metadata.description,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'IN',
        url: canonicalUrl,
      } as never);
    }
    schemaElement.textContent = JSON.stringify(schema);
    return () => { cancelled = true; };
  }, [
    appMetadata,
    blogPost,
    contentPage,
    isBlogIndex,
    isNotFound,
    isStudentPage,
    isDevDayPage,
    isTourPage,
    isConnectPage,
    locationPage,
    normalizedPath,
    pathname,
    project,
    serviceAreaPage,
  ]);

  const returnToHomepage = () => {
    window.location.href = '/start-project';
  };

  const withBusinessFooter = (page: React.ReactNode) => <Suspense fallback={pageFallback}>{page}<div className="pb-24 lg:pb-0"><BusinessFooter /></div></Suspense>;

  if (isConnectPage) {
    return <Suspense fallback={<div className="fixed inset-0 bg-[#EFE6D3]" />}><ConnectPage /></Suspense>;
  }

  if (isTourPage) {
    return <Suspense fallback={<div className="fixed inset-0 bg-[#09121F]" />}><TourPage /></Suspense>;
  }

  if (isDevDayPage) {
    return <Suspense fallback={pageFallback}><DevDayPage /></Suspense>;
  }

  if (isStudentPage) {
    return <Suspense fallback={pageFallback}><StudentToolsPage /></Suspense>;
  }

  if (blogPost) {
    return withBusinessFooter(<BlogArticlePage onStartProject={returnToHomepage} />);
  }

  if (isBlogIndex) {
    return withBusinessFooter(<BlogIndexPage />);
  }

  if (serviceAreaPage) {
    return withBusinessFooter(<ServiceAreaLandingPage page={serviceAreaPage} onStartProject={returnToHomepage} />);
  }

  if (contentPage) {
    return withBusinessFooter(<StandaloneContentPage page={contentPage} onStartProject={returnToHomepage} />);
  }

  if (locationPage) {
    return withBusinessFooter(<LocationHubPage page={locationPage} onStartProject={returnToHomepage} />);
  }

  return <App />;
}
