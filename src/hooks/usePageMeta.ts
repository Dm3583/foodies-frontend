import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_TITLE,
  DESCRIPTION_MAX_LENGTH,
  SITE_NAME,
  SITE_URL,
} from '../constants/seo';

export interface PageMeta {
  title?: string;
  description?: string;
  path?: string;
  image?: string | null;
  imageAlt?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  jsonLd?: object | object[] | null;
}

const ROBOTS_INDEX = 'index, follow, max-image-preview:large';
const ROBOTS_NOINDEX = 'noindex, follow';
const JSON_LD_ID = 'page-jsonld';

export const toAbsoluteUrl = (url: string) =>
  /^https?:\/\//i.test(url)
    ? url
    : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;

export const toMetaDescription = (text: string) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESCRIPTION_MAX_LENGTH) return clean;
  const cut = clean.slice(0, DESCRIPTION_MAX_LENGTH - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:!?-]+$/, '')}…`;
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.append(tag);
  }
  tag.content = content;
};

const removeMeta = (attr: 'name' | 'property', key: string) =>
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();

const DEFAULT_OG_IMAGE_INFO = [
  ['og:image:type', 'image/jpeg'],
  ['og:image:width', '1200'],
  ['og:image:height', '630'],
] as const;

const setCanonical = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.append(link);
  }
  link.href = href;
};

const setJsonLd = (json: string | null) => {
  document.getElementById(JSON_LD_ID)?.remove();
  if (!json) return;
  const script = document.createElement('script');
  script.id = JSON_LD_ID;
  script.type = 'application/ld+json';
  script.textContent = json;
  document.head.append(script);
};

interface ResolvedMeta {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  type: string;
  robots: string;
  jsonLd: string | null;
}

const applyMeta = (meta: ResolvedMeta) => {
  document.title = meta.title;
  setMeta('name', 'description', meta.description);
  setMeta('name', 'robots', meta.robots);
  setCanonical(meta.url);

  setMeta('property', 'og:type', meta.type);
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', meta.url);
  setMeta('property', 'og:image', meta.image);
  setMeta('property', 'og:image:alt', meta.imageAlt);

  const isDefaultImage = meta.image === DEFAULT_OG_IMAGE;
  for (const [key, value] of DEFAULT_OG_IMAGE_INFO) {
    if (isDefaultImage) setMeta('property', key, value);
    else removeMeta('property', key);
  }

  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', meta.image);
  setMeta('name', 'twitter:image:alt', meta.imageAlt);

  setJsonLd(meta.jsonLd);
};

const DEFAULT_META: ResolvedMeta = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  imageAlt: DEFAULT_OG_IMAGE_ALT,
  type: 'website',
  robots: ROBOTS_INDEX,
  jsonLd: null,
};

export function usePageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
  jsonLd,
}: PageMeta = {}) {
  const { pathname } = useLocation();
  const canonicalPath = path ?? pathname;
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    applyMeta({
      title: title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE,
      description: description
        ? toMetaDescription(description)
        : DEFAULT_DESCRIPTION,
      url: toAbsoluteUrl(canonicalPath),
      image: image ? toAbsoluteUrl(image) : DEFAULT_OG_IMAGE,
      imageAlt: image ? (imageAlt ?? title ?? SITE_NAME) : DEFAULT_OG_IMAGE_ALT,
      type,
      robots: noIndex ? ROBOTS_NOINDEX : ROBOTS_INDEX,
      jsonLd: jsonLdText,
    });
  }, [
    title,
    description,
    canonicalPath,
    image,
    imageAlt,
    type,
    noIndex,
    jsonLdText,
  ]);

  useEffect(() => () => applyMeta(DEFAULT_META), []);
}
