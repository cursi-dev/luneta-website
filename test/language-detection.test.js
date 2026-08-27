import test from 'node:test';
import assert from 'node:assert/strict';
import { localizedURL, normalizeLocale, resolvePreferredLocale } from '../src/scripts/languageDetection.js';

test('maps supported device languages to their regional website locale', () => {
    assert.equal(normalizeLocale('pt-BR'), 'pt');
    assert.equal(normalizeLocale('pt-PT'), 'pt-pt');
    assert.equal(normalizeLocale('es-ES'), 'es');
    assert.equal(normalizeLocale('es-MX'), 'es-mx');
    assert.equal(normalizeLocale('fr-CA'), 'fr');
    assert.equal(normalizeLocale('de-DE'), 'de');
    assert.equal(normalizeLocale('it-IT'), 'it');
});

test('uses an explicit saved language before the device language', () => {
    assert.equal(resolvePreferredLocale('en', ['pt-BR']), 'en');
    assert.equal(resolvePreferredLocale('fr', ['de-DE']), 'fr');
});

test('uses the first supported device language and defaults to English', () => {
    assert.equal(resolvePreferredLocale(null, ['ja-JP', 'es-MX', 'en-US']), 'es-mx');
    assert.equal(resolvePreferredLocale(null, ['ja-JP', 'ko-KR']), 'en');
});

test('preserves path, query and fragment when localizing a URL', () => {
    assert.equal(localizedURL('pt-pt', '/roadmap', '?source=app', '#current'), '/pt-pt/roadmap?source=app#current');
    assert.equal(localizedURL('en', '/', '', ''), '/');
});
