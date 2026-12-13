import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { handleContact } from '../src/worker.js';

test('static pages deny framing and allow the Turnstile client without inline JavaScript', async () => {
    const text = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
    assert.match(text, /^\/\*\n/);
    assert.match(text, /X-Frame-Options: DENY/);
    const policy = text.split('Content-Security-Policy: ')[1].split('\n')[0];
    const directives = new Set(policy.split(';').map(item => item.trim()));
    for (const directive of [
        "frame-ancestors 'none'", "base-uri 'none'", "object-src 'none'", "form-action 'self'",
        'frame-src https://challenges.cloudflare.com',
    ]) assert.ok(directives.has(directive), directive);
    const scripts = [...directives].find(item => item.startsWith('script-src '));
    assert.ok(scripts.split(' ').includes('https://challenges.cloudflare.com'));
    assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval|\*/);
});

test('contact responses are protected independently of static assets', async () => {
    const response = await handleContact(new Request('https://helloluneta.app/api/contact'), {});
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('Allow'), 'POST');
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
    assert.equal(response.headers.get('X-Frame-Options'), 'DENY');
    assert.match(response.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
});
