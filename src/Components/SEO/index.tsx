import React from 'react';

import { Language, LANGUAGES } from '../../Data/languages';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    canonicalUrl?: string;
    image?: string;
    imageAlt?: string;
    ogType?: 'website' | 'article' | 'product';
    noIndex?: boolean;
    schemaJson?: Record<string, unknown> | Array<Record<string, unknown>>;
    language?: Language;
    /** Caminho da mesma página em cada idioma. */
    alternates?: Record<Language, string>;
}

const DEFAULT_TITLE =
    'douglasndm.dev | Aplicativos eficientes para quem busca agilidade na vida';
const DEFAULT_DESCRIPTION =
    'Aplicativos eficientes para quem busca agilidade na vida. Conheça apps úteis, modernos e independentes desenvolvidos para iOS e Android.';
const DEFAULT_KEYWORDS =
    'aplicativos, apps, mobile, ios, android, controle de validades, produtividade, utilitários, deepvoid, pet gallery, playtrax, douglasndm';
const SITE_URL = 'https://douglasndm.dev';
const DEFAULT_IMAGE = `${SITE_URL}/Assets/Images/logo-horizontal.png`;
const SITE_NAME = 'douglasndm.dev';

const SEO: React.FC<SEOProps> = ({
    title,
    description = DEFAULT_DESCRIPTION,
    keywords = DEFAULT_KEYWORDS,
    canonicalUrl = SITE_URL,
    image,
    imageAlt,
    ogType = 'website',
    noIndex = false,
    schemaJson,
    language = 'pt-br',
    alternates,
}) => {
    const formattedTitle = title
        ? title.includes('douglasndm.dev')
            ? title
            : `${title} | douglasndm.dev`
        : DEFAULT_TITLE;

    const absoluteImage = image
        ? image.startsWith('http://') || image.startsWith('https://')
            ? image
            : `${SITE_URL}/${image.replace(/^\.?\//, '')}`
        : DEFAULT_IMAGE;

    const formattedImageAlt = imageAlt || formattedTitle;

    return (
        <>
            <title>{formattedTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <meta
                name="robots"
                content={noIndex ? 'noindex, nofollow' : 'index, follow'}
            />
            {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
            {alternates &&
                LANGUAGES.map(({ code }) => (
                    <link
                        key={code}
                        rel="alternate"
                        hrefLang={code}
                        href={`${SITE_URL}${alternates[code]}`}
                    />
                ))}

            {/* Open Graph / Facebook */}
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:type" content={ogType} />
            <meta property="og:title" content={formattedTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={absoluteImage} />
            <meta property="og:image:alt" content={formattedImageAlt} />
            <meta
                property="og:locale"
                content={
                    LANGUAGES.find(({ code }) => code === language)?.ogLocale
                }
            />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={formattedTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={absoluteImage} />
            <meta name="twitter:image:alt" content={formattedImageAlt} />

            {/* Structured Data (JSON-LD) */}
            {schemaJson && (
                <script type="application/ld+json">
                    {JSON.stringify(schemaJson)}
                </script>
            )}
        </>
    );
};

export default SEO;
