import React, { useMemo } from 'react';

import apps from '../../Data/Applications.json';

import Header from '../../Components/Header';
import AppItem from '../../Components/AppItem';
import Footer from '../../Components/Footer';
import SEO from '../../Components/SEO';

import {
    Container,
    MainContent,
    AppSectionList,
    AppSectionItem,
} from './styles';

const Home: React.FC = () => {
    const websiteSchema = useMemo(
        () => ({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'douglasndm.dev',
            url: 'https://douglasndm.dev/',
            description:
                'Conheça aplicativos úteis, modernos e independentes feitos para facilitar sua vida.',
            author: {
                '@type': 'Person',
                name: 'Douglas Nunes de Mattos',
            },
        }),
        []
    );

    return (
        <Container>
            <SEO
                title="Apps"
                description="Conheça aplicativos úteis, modernos e independentes feitos para facilitar sua vida."
                keywords="aplicativos, apps mobile, ios, android, controle de validades, deepvoid, pet gallery, playtrax, tabuada, jogo da velha, douglasndm"
                canonicalUrl="https://douglasndm.dev/"
                schemaJson={websiteSchema}
            />

            <Header />

            <MainContent>
                <AppSectionList>
                    {apps.map((app: IApp) => (
                        <AppSectionItem key={app.id}>
                            <AppItem App={app} />
                        </AppSectionItem>
                    ))}
                </AppSectionList>
            </MainContent>

            <Footer />
        </Container>
    );
};

export default Home;
