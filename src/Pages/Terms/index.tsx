import React from 'react';

import LegalPage from '../../Components/LegalPage';
import SEO from '../../Components/SEO';

import { TERMS } from './content';

const Terms: React.FC = () => (
    <LegalPage document={TERMS}>
        <SEO
            title="Termos de Uso"
            description="Termos de uso e condições gerais aplicáveis ao acesso e utilização do site e aplicativos vinculados a douglasndm.dev."
            keywords="termos de uso, condições de uso, termos douglasndm, aplicativos, regras"
            canonicalUrl="https://douglasndm.dev/terms"
        />
    </LegalPage>
);

export default Terms;
