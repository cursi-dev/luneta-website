export const supportedLocales = ['en', 'pt', 'pt-pt', 'es', 'es-mx', 'fr', 'de', 'it'];

export function normalizeLocale(language) {
    const value = language?.trim().toLowerCase().replaceAll('_', '-');
    if (!value) return null;
    if (value === 'pt-pt' || value.startsWith('pt-pt-')) return 'pt-pt';
    if (value === 'es-mx' || value.startsWith('es-mx-')) return 'es-mx';
    if (value.startsWith('pt')) return 'pt';
    if (value.startsWith('es')) return 'es';
    if (value.startsWith('fr')) return 'fr';
    if (value.startsWith('de')) return 'de';
    if (value.startsWith('it')) return 'it';
    if (value.startsWith('en')) return 'en';
    return null;
}

export function resolvePreferredLocale(savedLocale, deviceLanguages = []) {
    if (supportedLocales.includes(savedLocale)) return savedLocale;
    for (const language of deviceLanguages) {
        const locale = normalizeLocale(language);
        if (locale) return locale;
    }
    return 'en';
}

export function localizedURL(locale, pathname, search = '', hash = '') {
    const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
    const prefix = locale === 'en' ? '' : `/${locale}`;
    return `${prefix}${normalizedPath}${search}${hash}`;
}
