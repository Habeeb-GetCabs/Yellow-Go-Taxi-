import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from '../src/App';
import { TAXI_SERVICES } from '../src/data/servicesData';
import { TOUR_PAGES } from '../src/data/toursData';
import { BLOG_ARTICLES } from '../src/data/blogsData';
import { buildStructuredDataJson, type SeoHeadProps } from '../src/components/SeoHead';

interface RouteMeta extends SeoHeadProps {
  routePath: string;
}

const HOME_ROUTE: RouteMeta = {
  routePath: '/',
  title: 'Yellow Go Taxi | Coimbatore Local, Outstation & Tour Taxi Service',
  description: 'Plan your journey in Coimbatore with Yellow Go Taxi. Convenient booking experience, transparent trip fare estimates for local, hourly, outstation, and round-trip tours.',
  canonicalPath: '/',
};

function escapeHtmlAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function runPrerender() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  // Vite creates a clean dist directory before prerendering; keep its assets and public files intact.
  // Only the homepage and the standard 404 document are generated below.
  let generatedCount = 0;

  const adLandingRoutes: RouteMeta[] = [\n    '/services/local-taxi/',\n    '/services/outstation-drop/',\n    '/services/hourly-rental/',\n  ].map((routePath) => ({ ...HOME_ROUTE, routePath, noindex: true }));\n\n  for (const route of [HOME_ROUTE, ...adLandingRoutes, {
    routePath: '/404/',
    title: 'Page Not Found | Yellow Go Taxi',
    description: 'The requested page could not be found.',
    canonicalPath: '/',
    noindex: true,
  }]) {
    const appHtml = renderToString(<App initialPath={route.routePath} />);
    const canonicalUrl = `https://yellowgotaxi.com${route.canonicalPath}`;
    const rawImg = route.ogImage || 'hero-suv.webp';
    const fullImageUrl = rawImg.startsWith('http')
      ? rawImg
      : `https://yellowgotaxi.com/images/${rawImg.replace(/^\/?images\//, '')}`;
    const robotsContent = route.noindex ? 'noindex, follow' : 'index, follow';
    const ogType = route.ogType || 'website';
    const jsonLd = JSON.stringify(buildStructuredDataJson(route));

    let pageHtml = templateHtml
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(route.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeHtmlAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
        `<meta name="robots" content="${robotsContent}" />`
      )
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:type" content="${ogType}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:image" content="${escapeHtmlAttr(fullImageUrl)}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`
      )
      .replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:image" content="${escapeHtmlAttr(fullImageUrl)}" />`
      )
      .replace(
        '</head>',
        `<script id="ygt-schema-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`
      )
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    if (route.routePath === '/') {
      fs.writeFileSync(templatePath, pageHtml, 'utf-8');
    } else {
      const cleanRel = route.routePath.replace(/^\//, '').replace(/\/$/, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
      if (route.routePath === '/404/') {
        fs.writeFileSync(path.join(distDir, '404.html'), pageHtml, 'utf-8');
      }
    }
    generatedCount++;
  }

  console.log(`Prerendered ${generatedCount} static HTML pages into dist/`);
}

runPrerender();
