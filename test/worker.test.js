import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact } from '../src/worker.js';

const env = { TURNSTILE_SECRET: 'test-secret', RESEND_API_KEY: 'test-resend-key' };
const validBody = {
    name: 'Family', email: 'family@example.com', subject: 'Support', message: 'Please help.',
    website: '', locale: 'en', turnstileToken: 'valid-token'
};

function request(body = validBody, headers = {}) {
    return new Request('https://helloluneta.app/api/contact', {
        method: 'POST',
        headers: { Origin: 'https://helloluneta.app', 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body)
    });
}

test('rejects requests from another origin', async () => {
    const response = await handleContact(request(validBody, { Origin: 'https://example.com' }), env);
    assert.equal(response.status, 403);
});

test('rejects invalid contact fields before external requests', async () => {
    const response = await handleContact(request({ ...validBody, email: 'invalid' }), env);
    assert.equal(response.status, 400);
});

test('rejects oversized request bodies', async () => {
    const response = await handleContact(request({ ...validBody, message: 'x'.repeat(13_000) }), env);
    assert.equal(response.status, 413);
});

test('rejects failed Turnstile validation', async (context) => {
    context.mock.method(globalThis, 'fetch', async () => Response.json({ success: false }));
    const response = await handleContact(request(), env);
    assert.equal(response.status, 403);
});

test('sends verified messages through Resend', async (context) => {
    const fetchMock = context.mock.method(globalThis, 'fetch', async (url, options) => {
        if (String(url).includes('siteverify')) {
            return Response.json({ success: true, hostname: 'helloluneta.app', action: 'contact' });
        }
        assert.equal(url, 'https://api.resend.com/emails');
        assert.equal(options.headers.Authorization, 'Bearer test-resend-key');
        const email = JSON.parse(options.body);
        assert.equal(email.from, 'Luneta Support <support@helloluneta.app>');
        assert.deepEqual(email.to, ['support@helloluneta.app']);
        assert.equal(email.reply_to, validBody.email);
        assert.ok(email.html.includes(validBody.message));
        assert.ok(email.text.includes(validBody.message));
        return Response.json({ id: 'email-id' });
    });
    const response = await handleContact(request(), env);
    assert.equal(response.status, 200);
    assert.equal(fetchMock.mock.callCount(), 2);
});
