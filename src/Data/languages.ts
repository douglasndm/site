/** Idiomas das páginas traduzidas. O português fica sem prefixo no endereço. */
export type Language = 'pt-br' | 'en' | 'es';

export const LANGUAGES: { code: Language; name: string; ogLocale: string }[] = [
    { code: 'pt-br', name: 'Português', ogLocale: 'pt_BR' },
    { code: 'en', name: 'English', ogLocale: 'en_US' },
    { code: 'es', name: 'Español', ogLocale: 'es_ES' },
];

export function languageOf(pathname: string): Language {
    const prefix = pathname.split('/')[1];
    return prefix === 'en' || prefix === 'es' ? prefix : 'pt-br';
}
