import React from 'react';

import LegalPage from '../../Components/LegalPage';
import SEO from '../../Components/SEO';

import { PRIVACY } from './content';

const Privacy: React.FC = () => (
    <LegalPage document={PRIVACY}>
        <SEO
            title="Política de Privacidade"
            description="Política de Privacidade e diretrizes de proteção e tratamento de dados pessoais dos aplicativos e do site douglasndm.dev, em conformidade com a LGPD."
            keywords="política de privacidade, privacidade, lgpd, proteção de dados, douglasndm, aplicativos"
            canonicalUrl="https://douglasndm.dev/privacy"
        />
    </LegalPage>
);

export default Privacy;
