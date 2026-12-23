import React from 'react';
import { useLocation } from 'react-router';

import LegalPage from '../../Components/LegalPage';
import SEO from '../../Components/SEO';
import { languageOf, Language } from '../../Data/languages';

import { SUPPORT } from './content';

const PATHS: Record<Language, string> = {
    'pt-br': '/tropijet/support',
    en: '/en/tropijet/support',
    es: '/es/tropijet/support',
};

const PAGES: Record<
    Language,
    { label: string; description: string; keywords: string }
> = {
    'pt-br': {
        label: 'Suporte',
        description:
            'Ajuda do Tropijet: progresso, compras, reembolso e como excluir a conta e os dados.',
        keywords: 'tropijet, suporte, ajuda, excluir conta, compras, reembolso',
    },
    en: {
        label: 'Support',
        description:
            'Tropijet help: progress, purchases, refunds and how to delete your account and data.',
        keywords: 'tropijet, support, help, delete account, purchases, refund',
    },
    es: {
        label: 'Soporte',
        description:
            'Ayuda de Tropijet: progreso, compras, reembolsos y cómo eliminar la cuenta y los datos.',
        keywords:
            'tropijet, soporte, ayuda, eliminar cuenta, compras, reembolso',
    },
};

/** A mesma página em /tropijet/support, /en/... e /es/... (routes.ts). */
const Support: React.FC = () => {
    const language = languageOf(useLocation().pathname);
    const document = SUPPORT[language];
    const { label, description, keywords } = PAGES[language];

    return (
        <LegalPage
            document={document}
            language={language}
            translations={PATHS}
            helpLabel={label}
        >
            <SEO
                title={document.title}
                description={description}
                keywords={keywords}
                canonicalUrl={`https://douglasndm.dev${PATHS[language]}`}
                language={language}
                alternates={PATHS}
            />
        </LegalPage>
    );
};

export default Support;
