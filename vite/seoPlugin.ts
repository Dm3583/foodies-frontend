import type { Plugin } from 'vite';

interface SeoPluginOptions {
  // Public site origin without a trailing slash.
  siteUrl: string;
  // Backend base URL. When it is reachable at build time, the sitemap also
  // lists every category and recipe; otherwise only the static pages.
  apiUrl?: string;
}

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

const FETCH_TIMEOUT_MS = 10_000;
// Backend maximum for GET /recipes?limit=
const RECIPES_PAGE_LIMIT = 50;
const MAX_RECIPE_PAGES = 100;

// Paths that are private (PrivateRoute) or useless for search engines.
const DISALLOWED_PATHS = ['/recipe/add', '/user/'];

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const getJson = async (url: string): Promise<unknown> => {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.json();
};

const asList = (data: unknown): { id?: unknown }[] => {
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object' && 'data' in data) {
    return Array.isArray(data.data) ? data.data : [];
  }
  return [];
};

const getIds = (data: unknown) =>
  asList(data)
    .map((item) => item.id)
    .filter((id): id is string => typeof id === 'string' && id.length > 0);

async function fetchDynamicEntries(apiUrl: string): Promise<SitemapEntry[]> {
  const base = apiUrl.replace(/\/+$/, '');

  const categoryIds = getIds(await getJson(`${base}/categories`));

  const recipeIds: string[] = [];
  for (let page = 1; page <= MAX_RECIPE_PAGES; page += 1) {
    const data = await getJson(
      `${base}/recipes?page=${page}&limit=${RECIPES_PAGE_LIMIT}`,
    );
    recipeIds.push(...getIds(data));
    const totalPages =
      data && typeof data === 'object' && 'totalPages' in data
        ? Number(data.totalPages)
        : 1;
    if (!(page < totalPages)) break;
  }

  return [
    ...categoryIds.map<SitemapEntry>((id) => ({
      path: `/?category=${encodeURIComponent(id)}`,
      changefreq: 'weekly',
      priority: 0.8,
    })),
    ...recipeIds.map<SitemapEntry>((id) => ({
      path: `/recipe/${encodeURIComponent(id)}`,
      changefreq: 'monthly',
      priority: 0.7,
    })),
  ];
}

const buildSitemap = (siteUrl: string, entries: SitemapEntry[]) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = entries
    .map(
      ({ path, changefreq, priority }) =>
        `  <url>\n    <loc>${escapeXml(`${siteUrl}${path}`)}</loc>\n` +
        `    <lastmod>${lastmod}</lastmod>\n` +
        `    <changefreq>${changefreq}</changefreq>\n` +
        `    <priority>${priority.toFixed(1)}</priority>\n  </url>`,
    )
    .join('\n');

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls}\n</urlset>\n`
  );
};

const buildRobots = (siteUrl: string) =>
  [
    'User-agent: *',
    'Allow: /',
    ...DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');

// Fills %SITE_URL% in index.html and emits robots.txt and sitemap.xml.
export default function seoPlugin({
  siteUrl,
  apiUrl,
}: SeoPluginOptions): Plugin {
  return {
    name: 'foodies-seo',

    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),

    // Dev server: serve robots.txt so it can be checked locally.
    configureServer(server) {
      server.middlewares.use('/robots.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end(buildRobots(siteUrl));
      });
    },

    async generateBundle() {
      const entries: SitemapEntry[] = [
        { path: '/', changefreq: 'daily', priority: 1 },
        { path: '/?category=all', changefreq: 'daily', priority: 0.9 },
      ];

      if (apiUrl && /^https?:\/\//.test(apiUrl)) {
        try {
          entries.push(...(await fetchDynamicEntries(apiUrl)));
        } catch (error) {
          this.warn(
            `sitemap.xml: API not reachable, only static pages are listed (${
              error instanceof Error ? error.message : String(error)
            })`,
          );
        }
      }

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: buildRobots(siteUrl),
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemap(siteUrl, entries),
      });
      this.info?.(`sitemap.xml: ${entries.length} URLs`);
    },
  };
}
