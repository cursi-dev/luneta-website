import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { privacyUpdates } from '../src/content/privacyUpdates.js';

const origin = 'https://helloluneta.app';
const live = process.argv.includes('--live');
const locales = { '': 'en', en: 'en', pt: 'pt-BR', 'pt-pt': 'pt-PT', es: 'es-ES', 'es-mx': 'es-MX', fr: 'fr', de: 'de', it: 'it' };
const pathFor = (locale, page) => `${locale ? `/${locale}` : ''}/${page}`;
const escapeHTML = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const article = html => html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
const sitemap = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
let count = 0;
for (const [locale, lang] of Object.entries(locales)) {
  for (const page of ['privacy', 'privacy-choices']) {
    const route = pathFor(locale, page);
    const local = await readFile(new URL(`../dist${route}/index.html`, import.meta.url), 'utf8');
    let html = local;
    if (live) {
      const redirect = await fetch(`${origin}${route}`, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
      assert([301, 302, 307, 308].includes(redirect.status), `Expected slash redirect: ${route}`);
      assert.equal(new URL(redirect.headers.get('location'), origin).href, `${origin}${route}/`);
      const response = await fetch(`${origin}${route}/`, { signal: AbortSignal.timeout(20000) });
      assert.equal(response.status, 200, route);
      html = await response.text();
      assert.equal(article(html), article(local), `Published article differs from build: ${route}`);
    }
    assert(html.includes(`<html lang="${lang}"`), `HTML language: ${route}`);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `One h1: ${route}`);
    const canonical = `${origin}${pathFor(locale === 'en' ? '' : locale, page)}`;
    assert(html.includes(`<link rel="canonical" href="${canonical}">`), `Canonical: ${route}`);
    for (const [alternate, alternateLang] of Object.entries(locales).filter(([key]) => key !== 'en')) {
      assert(html.includes(`hreflang="${alternateLang}" href="${origin}${pathFor(alternate, page)}"`), `Alternate ${alternate}: ${route}`);
    }
    assert(html.includes(`hreflang="x-default" href="${origin}/${page}"`), `x-default: ${route}`);
    assert(sitemap.includes(`<loc>${origin}${route}/</loc>`), `Sitemap: ${route}`);
    const content = privacyUpdates[locale || 'en'];
    assert(html.includes(content.date), `Revision date: ${route}`);
    for (const section of content[page === 'privacy' ? 'policy' : 'choices']) {
      for (const text of section) assert(html.includes(escapeHTML(text)), `Missing translated disclosure: ${route}: ${text.slice(0, 55)}`);
    }
    for (const [, href] of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
      const file = href.endsWith('/') ? `${href}index.html` : /\.[a-z\d]+$/i.test(href) ? href : `${href}/index.html`;
      await access(new URL(`../dist${file}`, import.meta.url));
    }
    console.log(`OK ${live ? 'published' : 'build'} ${route}`);
    count++;
  }
}
if (live) {
  const response = await fetch(`${origin}/sitemap-0.xml`, { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200);
  const publishedSitemap = await response.text();
  for (const locale of Object.keys(locales)) for (const page of ['privacy', 'privacy-choices']) {
    assert(publishedSitemap.includes(`<loc>${origin}${pathFor(locale, page)}/</loc>`));
  }
}
console.log(`Verified ${count} privacy routes, disclosures, internal links, locale metadata and sitemap.`);
