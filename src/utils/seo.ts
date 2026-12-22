export const SITE_URL = 'https://offscript-vercel.app';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown>) {
  const id = 'offscript-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applySeoMeta(meta: SeoMeta) {
  const origin = SITE_URL;
  const canonicalUrl = `${origin}${meta.path}`;
  const ogType = meta.type ?? 'website';

  document.title = meta.title;

  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'CTRL+STYLE');
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  if (meta.image) {
    const absImage = meta.image.startsWith('http') ? meta.image : `${origin}${meta.image}`;
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absImage);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absImage);
  }

  upsertCanonical(canonicalUrl);

  if (meta.jsonLd) {
    upsertJsonLd(meta.jsonLd);
  }
}

export const HOME_SEO: SeoMeta = {
  title: 'CTRL+STYLE — Experimental Gen-Z Fashion & Culture Zine',
  description:
    'Explore raw flash photography, anti-algorithmic style guides, warehouse runways, and underground Gen-Z designers on CTRL+STYLE. Read Issue 014 now.',
  path: '/',
  type: 'website',
  image: '/src/assets/images/hero_streetwear_portrait_1797833079024.jpg',
};

export const NOT_FOUND_SEO: SeoMeta = {
  title: 'Page Not Found | CTRL+STYLE Magazine',
  description:
    'This page is not in the CTRL+STYLE archive. Return to the homepage to explore fashion stories, beauty features, and designer Q&As.',
  path: '/404',
  type: 'website',
};
