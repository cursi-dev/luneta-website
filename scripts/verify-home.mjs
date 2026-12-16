import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { homeCopy } from '../src/content/home.js';
import { supportedLocales } from '../src/scripts/languageDetection.js';

const origin = 'https://helloluneta.app';
const dist = new URL('../dist/', import.meta.url);
const sitemap = await readFile(new URL('sitemap-0.xml', dist), 'utf8');
const canonical = locale => locale === 'en' ? origin + '/' : origin + '/' + locale + '/';
assert.deepEqual(Object.keys(homeCopy).sort(), [...supportedLocales].sort());

for (const prefix of ['', ...supportedLocales]) {
    const locale = prefix || 'en';
    const { lang, tagline, description, accent } = homeCopy[locale];
    const path = prefix ? `/${prefix}/` : '/';
    const html = await readFile(new URL(path.slice(1) + 'index.html', dist), 'utf8');
    const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
    assert.equal(headings.length, 1, path);
    assert.equal(headings[0][1].replace(/<[^>]+>/g, ''), tagline, path);
    assert.ok(headings[0][1].includes(`>${accent}</em>`), path);
    assert.ok(html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1].includes(tagline), path);
    assert.equal(html.match(/<p class="lead"[^>]*>(.*?)<\/p>/s)?.[1], description, path);
    assert.ok(html.includes(`name="description" content="${description}"`), path);
    assert.ok(html.includes(`property="og:description" content="${description}"`), path);
    assert.ok(html.includes(`<html lang="${lang}"`), path);
    assert.ok(html.includes(`rel="canonical" href="${canonical(locale)}"`), path);
    assert.ok(html.includes(`hreflang="x-default" href="${origin}/"`), path);
    for (const [key, translation] of Object.entries(homeCopy)) {
        assert.ok(html.includes(`hreflang="${translation.lang}" href="${canonical(key)}"`), path);
    }
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
    for (const [, href] of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
        const file = href.endsWith('/') ? href + 'index.html' : /\.[a-z\d]+$/i.test(href) ? href : href + '/index.html';
        await access(new URL(file.slice(1), dist));
    }
}
console.log('Verified localized home pages and the English alias.');
