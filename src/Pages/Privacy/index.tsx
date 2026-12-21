import React from 'react';
import { useLocation } from 'react-router';

import LegalPage from '../../Components/LegalPage';
import SEO from '../../Components/SEO';
import { LegalDocument } from '../../Data/legal';
import { languageOf, Language } from '../../Data/languages';

import { PRIVACY } from './content';
import { PRIVACY_EN } from './content.en';
import { PRIVACY_ES } from './content.es';

const SITE_URL = 'https://douglasndm.dev';

const PATHS: Record<Language, string> = {
    'pt-br': '/privacy',
    en: '/en/privacy',
    es: '/es/privacy',
};

const PAGES: Record<
    Language,
    { document: LegalDocument; description: string; keywords: string }
> = {
    'pt-br': {
        document: PRIVACY,
        description:
            'Política de Privacidade e diretrizes de proteção e tratamento de dados pessoais dos aplicativos e do site douglasndm.dev, em conformidade com a LGPD.',
        keywords:
            'política de privacidade, privacidade, lgpd, proteção de dados, douglasndm, aplicativos',
    },
    en: {
        document: PRIVACY_EN,
        description:
            'Privacy Policy of the douglasndm.dev website, apps and games: what is collected, why, who it is shared with and how to exercise your rights.',
        keywords:
            'privacy policy, privacy, lgpd, data protection, douglasndm, apps, games',
    },
    es: {
        document: PRIVACY_ES,
        description:
            'Política de Privacidad del sitio, las aplicaciones y los juegos de douglasndm.dev: qué se recopila, para qué, con quién se comparte y cómo ejercer tus derechos.',
        keywords:
            'política de privacidad, privacidad, lgpd, protección de datos, douglasndm, aplicaciones, juegos',
    },
};

/** A mesma página em /privacy, /en/privacy e /es/privacy (routes.ts). */
const Privacy: React.FC = () => {
    const language = languageOf(useLocation().pathname);
    const { document, description, keywords } = PAGES[language];

    return (
        <LegalPage document={document} language={language} translations={PATHS}>
            <SEO
                title={document.title}
                description={description}
                keywords={keywords}
                canonicalUrl={`${SITE_URL}${PATHS[language]}`}
                language={language}
                alternates={PATHS}
            />
        </LegalPage>
    );
};

export default Privacy;
