import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { supportEmail, teamEmail } from '../src/content/contacts.js';
import { help } from '../src/content/help.js';
import { supportedLocales } from '../src/scripts/languageDetection.js';

const origin = 'https://helloluneta.app';
const sitemap = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
assert.deepEqual(Object.keys(help).sort(), [...supportedLocales].sort());
assert.equal(supportEmail, 'support@helloluneta.app');
assert.equal(teamEmail, 'team@helloluneta.app');
const dist = new URL('../dist/', import.meta.url);
const allowedRecipients = new Set([supportEmail, teamEmail]);
const pages = (await readdir(dist, { recursive: true })).filter(file => file.endsWith('.html'));
for (const file of pages) {
    const html = await readFile(new URL(file, dist), 'utf8');
    for (const [, recipient] of html.matchAll(/href="mailto:([^"?]*)/gi)) {
        assert.ok(allowedRecipients.has(decodeURIComponent(recipient)), `Unexpected mail recipient in ${file}`);
    }
}
let count = 0;

for (const prefix of ['', ...supportedLocales]) {
    const locale = prefix || 'en';
    const copy = help[locale];
    const base = locale === 'en' ? '' : `/${locale}`;
    for (const page of ['support', 'contact', 'delete-account']) {
        const path = prefix ? `/${prefix}/${page}` : `/${page}`;
        const html = await readFile(new URL(`../dist${path}/index.html`, import.meta.url), 'utf8');
        assert.ok(html.includes(`<html lang="${copy.lang}"`), path);
        assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
        assert.ok(html.includes(`rel="canonical" href="${origin}${base}/${page}"`), path);
        assert.ok(html.includes(`hreflang="x-default" href="${origin}/${page}"`), path);
        for (const [key, translation] of Object.entries(help)) {
            const alternate = key === 'en' ? '' : `/${key}`;
            assert.ok(html.includes(`hreflang="${translation.lang}" href="${origin}${alternate}/${page}"`), path);
        }
        assert.ok(sitemap.includes(`<loc>${origin}${path}/</loc>`), path);
        const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
        const primary = page === 'contact' ? teamEmail : supportEmail;
        assert.ok(main.includes(`data-copy-email="${primary}"`), path);
        assert.ok(main.includes(`>${page === 'contact' ? copy.teamAction : copy.action}</a>`), path);
        assert.equal(main.includes(`href="mailto:${supportEmail}"`), true, path);
        assert.ok(main.includes(`href="mailto:${primary}?subject=`), path);
        assert.equal(main.includes(`href="mailto:${teamEmail}"`), page !== 'delete-account', path);
        assert.equal(main.includes('data-contact-form'), page === 'support', path);
        for (const [, href] of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
            const file = href.endsWith('/') ? `${href}index.html` : /\.[a-z\d]+$/i.test(href) ? href : `${href}/index.html`;
            await access(new URL(`../dist${file}`, import.meta.url));
        }
        count++;
    }
}
console.log(`Verified ${count} contact, support and account deletion routes and mail links in ${pages.length} pages.`);
