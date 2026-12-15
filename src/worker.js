import { supportEmail, supportSender } from './content/contacts.js';

const allowedOrigins = new Set(['https://helloluneta.app', 'http://localhost:4321', 'http://localhost:8787']);

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname === '/api/contact') {
            return handleContact(request, env);
        }
        return env.ASSETS.fetch(request);
    }
};

export async function handleContact(request, env) {
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
    const origin = request.headers.get('Origin');
    if (!origin || !allowedOrigins.has(origin)) return json({ error: 'Forbidden' }, 403);
    if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return json({ error: 'Unsupported content type' }, 415);
    let body;
    try { body = await readJson(request, 12_000); } catch (error) {
        return json({ error: error instanceof RangeError ? 'Payload too large' : 'Invalid request' }, error instanceof RangeError ? 413 : 400);
    }
    const fields = validateFields(body);
    if (!fields) return json({ error: 'Invalid fields' }, 400);
    if (fields.website) return json({ success: true });

    const verified = await verifyTurnstile(fields.turnstileToken, request, env.TURNSTILE_SECRET);
    if (!verified) return json({ error: 'Human verification failed' }, 403);

    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: supportSender,
            to: [supportEmail],
            reply_to: fields.email,
            subject: `[Luneta website] ${fields.subject}`,
            text: `Name: ${fields.name}\nEmail: ${fields.email}\nLocale: ${fields.locale}\n\n${fields.message}`,
            html: `<p><strong>Name:</strong> ${escapeHtml(fields.name)}</p><p><strong>Email:</strong> ${escapeHtml(fields.email)}</p><p><strong>Locale:</strong> ${escapeHtml(fields.locale)}</p><hr><p>${escapeHtml(fields.message).replaceAll('\n', '<br>')}</p>`
        })
    });
    if (!response.ok) {
        console.error(JSON.stringify({ event: 'contact_email_failed', status: response.status }));
        return json({ error: 'Delivery failed' }, 502);
    }
    return json({ success: true });
}

function validateFields(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const field = (name, max) => typeof value[name] === 'string' && value[name].trim().length <= max ? value[name].trim() : null;
    const name = field('name', 100); const email = field('email', 254); const subject = field('subject', 160);
    const message = field('message', 5000); const website = field('website', 200) ?? ''; const locale = field('locale', 10) ?? 'en';
    const turnstileToken = field('turnstileToken', 2048);
    if (!name || !email || !subject || !message || !turnstileToken || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
    return { name, email, subject, message, website, locale, turnstileToken };
}

async function readJson(request, maximumBytes) {
    if (!request.body) throw new SyntaxError('Missing body');
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let size = 0;
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > maximumBytes) {
            await reader.cancel();
            throw new RangeError('Payload too large');
        }
        text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text);
}

async function verifyTurnstile(token, request, secret) {
    if (!secret) return false;
    const payload = { secret, response: token, idempotency_key: crypto.randomUUID() };
    const remoteIp = request.headers.get('CF-Connecting-IP');
    if (remoteIp) payload.remoteip = remoteIp;
    try {
        const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        });
        if (!response.ok) return false;
        const result = await response.json();
        return result.success === true && result.hostname === 'helloluneta.app' && result.action === 'contact';
    } catch { return false; }
}

function escapeHtml(value) {
    return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function json(body, status = 200, headers = {}) {
    return Response.json(body, {
        status,
        headers: {
            ...headers,
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
            'Referrer-Policy': 'no-referrer',
        }
    });
}
