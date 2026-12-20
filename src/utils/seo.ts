import { useEffect } from 'react';
import type { CaseStudy, ExecutionModule, LegalDocument } from '../types/advisory';

export const SITE_URL = 'https://liftoffnexus.com';
export const BRAND_ENTITY_NAME = 'Lift Off Nexus';
export const PRINCIPAL_AUTHOR_NAME = 'Yassine Mesnaoui';
export const DEFAULT_ROBOTS_CONTENT =
  'index, follow, max-image-preview:large, max-snippet:-1';
export const HOMEPAGE_KNOWS_ABOUT = [
  'Fractional Chief Growth Officer',
  'Executive Business Growth Consulting',
  'Commercial Strategy',
  'Sales Architecture',
  'High-Ticket Positioning',
] as const;

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords?: string;
  robots: string;
  canonicalPath: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND_ENTITY_NAME,
  url: `${SITE_URL}/`,
};

const PERSON_REF = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: PRINCIPAL_AUTHOR_NAME,
  alternateName: 'Yassine',
  url: `${SITE_URL}/`,
};

export function getSeoMetaForRoute(
  pathname: string,
  caseStudies: CaseStudy[],
  executionModules: ExecutionModule[] = [],
  legalDocuments: LegalDocument[] = []
): RouteSeoMeta {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');

  if (normalizedPath === '/') {
    const canonicalUrl = `${SITE_URL}/`;
    return {
      title:
        'Yassine Mesnaoui | Lift Off Nexus — Fractional Chief Growth Officer',
      description:
        'Fractional chief growth officer & executive business growth consultant. Yassine Mesnaoui at Lift Off Nexus directs strategy, sales policy, and scale.',
      keywords:
        'fractional chief growth officer, executive business growth consultant, Yassine Mesnaoui, Lift Off Nexus, commercial strategy, sales architecture, high-ticket positioning',
      robots: DEFAULT_ROBOTS_CONTENT,
      canonicalPath: '/',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            ...ORGANIZATION_REF,
            description:
              'Independent executive business growth consultancy specializing in commercial strategy, sales architecture, and high-ticket positioning for established founders.',
            founder: { '@id': `${SITE_URL}/#person` },
          },
          {
            ...PERSON_REF,
            jobTitle:
              'Fractional Chief Growth Officer & Executive Business Growth Consultant',
            worksFor: { '@id': `${SITE_URL}/#organization` },
            knowsAbout: [...HOMEPAGE_KNOWS_ABOUT],
          },
          {
            '@type': 'ProfessionalService',
            '@id': `${SITE_URL}/#service`,
            name: 'Lift Off Nexus — Fractional Chief Growth Officer & Executive Advisory',
            url: canonicalUrl,
            description:
              'Executive business growth consulting and commercial planification for modern, established founders—operating on the Artist vs. Executive Manager model.',
            provider: { '@id': `${SITE_URL}/#organization` },
            founder: { '@id': `${SITE_URL}/#person` },
            serviceType: [
              'Fractional Chief Growth Officer',
              'Executive Business Growth Consultant',
              'Commercial Strategy',
              'Sales Architecture',
            ],
            knowsAbout: [...HOMEPAGE_KNOWS_ABOUT],
            areaServed: 'Worldwide',
          },
        ],
      },
    };
  }

  if (normalizedPath === '/work') {
    const canonicalUrl = `${SITE_URL}/work`;
    return {
      title: 'Ventures Built & Directed | Yassine Mesnaoui — Lift Off Nexus',
      description:
        'Selected ventures directed by Yassine Mesnaoui at Lift Off Nexus across aesthetic dentistry, Accenture Song, CreativeDrive, urban mobility, and fintech.',
      keywords:
        'Yassine Mesnaoui portfolio, Lift Off Nexus ventures, fractional chief growth officer case studies, executive business growth consultant',
      robots: DEFAULT_ROBOTS_CONTENT,
      canonicalPath: '/work',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Ventures Built & Directed — Lift Off Nexus',
            url: canonicalUrl,
            author: PERSON_REF,
            publisher: ORGANIZATION_REF,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${SITE_URL}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Ventures',
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    };
  }

  if (normalizedPath === '/apply') {
    const canonicalUrl = `${SITE_URL}/apply`;
    return {
      title: 'Private Inquiry | Yassine Mesnaoui — Lift Off Nexus',
      description:
        'Submit a private strategic inquiry to fractional chief growth officer Yassine Mesnaoui at Lift Off Nexus for commercial strategy and sales architecture.',
      keywords:
        'private inquiry Lift Off Nexus, hire fractional chief growth officer, executive business growth consultant inquiry, Yassine Mesnaoui',
      robots: DEFAULT_ROBOTS_CONTENT,
      canonicalPath: '/apply',
      canonicalUrl,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            '@id': `${canonicalUrl}#contact`,
            name: 'Private Inquiry — Yassine Mesnaoui | Lift Off Nexus',
            url: canonicalUrl,
            description:
              'Direct private inquiry for established founders seeking a fractional chief growth officer, commercial strategy, and deal-closing direction.',
            mainEntity: {
              '@id': `${SITE_URL}/#apply-service`,
            },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/#apply-service`,
            name: 'Fractional Chief Growth Officer & Executive Business Growth Consulting',
            url: canonicalUrl,
            description:
              'Executive commercial direction, sales policy, and high-ticket scaling structure for established dentists, lawyers, real estate principals, travel agencies, and app founders.',
            serviceType: [
              'Fractional Chief Growth Officer',
              'Executive Business Growth Consultant',
              'Commercial Strategy & Sales Architecture',
            ],
            provider: {
              ...ORGANIZATION_REF,
              founder: PERSON_REF,
            },
            audience: {
              '@type': 'BusinessAudience',
              audienceType:
                'Established modern business owners and founders past the startup phase',
            },
            potentialAction: {
              '@type': 'CommunicateAction',
              target: canonicalUrl,
              name: 'Submit Private Executive Inquiry',
            },
          },
        ],
      },
    };
  }

  if (normalizedPath.startsWith('/work/')) {
    const rawSlug = normalizedPath.replace('/work/', '');
    const normalizedSlug =
      rawSlug === 'liftoff-finance-app' ? 'lift-off-finance-app' : rawSlug;
    const study = caseStudies.find((item) => item.slug === normalizedSlug);
    if (study) {
      const canonicalUrl = `${SITE_URL}${study.route}`;
      const isCosmeticDental = study.slug === 'aura-dental-collective';
      const displayName = isCosmeticDental
        ? 'Cosmetic Dental Studios — Dr. Victoria Rose Veytsman'
        : study.name;
      const displayHeadline = isCosmeticDental
        ? 'Cosmetic Dental Studios — Dr. Victoria Rose Veytsman: Scaling Clinical Authority Into a Multi-Studio Ecosystem'
        : `${study.name}: ${study.executiveHeadline}`;
      const title = isCosmeticDental
        ? 'Cosmetic Dental Studios — Dr. Victoria Rose Veytsman | Lift Off Nexus'
        : (study.seoTitle ??
          `${study.name} (${study.industry}) | Yassine Mesnaoui — Lift Off Nexus`);
      const description = isCosmeticDental
        ? 'How Yassine Mesnaoui and Lift Off Nexus structured Cosmetic Dental Studios—scaling Dr. Victoria Rose Veytsman across NYC, Beverly Hills & Dubai.'
        : (study.seoDescription ?? study.summary);

      return {
        title,
        description,
        keywords:
          study.seoKeywords && study.seoKeywords.length > 0
            ? study.seoKeywords.join(', ')
            : 'fractional chief growth officer, executive business growth consultant, Yassine Mesnaoui, Lift Off Nexus',
        robots: DEFAULT_ROBOTS_CONTENT,
        canonicalPath: study.route,
        canonicalUrl,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CreativeWork',
              '@id': `${canonicalUrl}#work`,
              name: displayHeadline,
              headline: displayHeadline,
              description,
              url: canonicalUrl,
              genre: study.industry,
              ...(study.seoKeywords && study.seoKeywords.length > 0
                ? { keywords: study.seoKeywords.join(', ') }
                : {}),
              author: PERSON_REF,
              publisher: ORGANIZATION_REF,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${SITE_URL}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Ventures',
                  item: `${SITE_URL}/work`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: displayName,
                  item: canonicalUrl,
                },
              ],
            },
          ],
        },
      };
    }
  }

  if (
    normalizedPath.startsWith('/execution/') ||
    normalizedPath.startsWith('/capabilities/')
  ) {
    const slug = normalizedPath
      .replace('/execution/', '')
      .replace('/capabilities/', '');
    const mod = executionModules.find((item) => item.slug === slug);
    if (mod) {
      const canonicalUrl = `${SITE_URL}${mod.route}`;
      return {
        title: `${mod.title} — Execution Arm | Yassine Mesnaoui — Lift Off Nexus`,
        description: mod.outcomeStatement,
        keywords: `${mod.title}, fractional chief growth officer, executive business growth consultant, Lift Off Nexus`,
        robots: DEFAULT_ROBOTS_CONTENT,
        canonicalPath: mod.route,
        canonicalUrl,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${mod.title} — Optional Team-Deployed Module ${mod.number}`,
          url: canonicalUrl,
          description: mod.outcomeStatement,
          provider: {
            ...ORGANIZATION_REF,
            founder: PERSON_REF,
          },
        },
      };
    }
  }

  if (normalizedPath.startsWith('/legal/')) {
    const slug = normalizedPath.replace('/legal/', '');
    const doc = legalDocuments.find((item) => item.slug === slug);
    if (doc) {
      const canonicalUrl = `${SITE_URL}${doc.route}`;
      return {
        title: `${doc.title} | Yassine Mesnaoui — Lift Off Nexus`,
        description: doc.subline,
        robots: DEFAULT_ROBOTS_CONTENT,
        canonicalPath: doc.route,
        canonicalUrl,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${doc.title} — Lift Off Nexus`,
          url: canonicalUrl,
          description: doc.subline,
          publisher: ORGANIZATION_REF,
        },
      };
    }
  }

  // Fallback 404 route metadata
  const canonicalUrl = `${SITE_URL}${normalizedPath || '/'}`;
  return {
    title: 'Page Not Found | Yassine Mesnaoui — Lift Off Nexus',
    description:
      'Fractional chief growth officer & executive business growth consultant. Return home to explore Lift Off Nexus.',
    robots: 'noindex, follow',
    canonicalPath: normalizedPath || '/',
    canonicalUrl,
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Page Not Found — Lift Off Nexus',
      url: canonicalUrl,
      publisher: ORGANIZATION_REF,
    },
  };
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useRouteSeo(
  pathname: string,
  caseStudies: CaseStudy[],
  executionModules: ExecutionModule[] = [],
  legalDocuments: LegalDocument[] = []
): void {
  useEffect(() => {
    const meta = getSeoMetaForRoute(
      pathname,
      caseStudies,
      executionModules,
      legalDocuments
    );
    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    if (meta.keywords) {
      upsertMetaTag('name', 'keywords', meta.keywords);
    }
    upsertMetaTag('name', 'robots', meta.robots);
    upsertMetaTag('property', 'og:type', meta.ogType);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', meta.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);

    let canonicalLink = document.head.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', meta.canonicalUrl);

    let schemaScript = document.head.querySelector(
      'script[data-brand-schema="true"]'
    ) as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      schemaScript.setAttribute('data-brand-schema', 'true');
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(meta.jsonLd);
  }, [pathname, caseStudies, executionModules, legalDocuments]);
}
