import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router';

import apps from '../../Data/Applications.json';

import Header from '../../Components/Header';
import AppItem from '../../Components/AppItem';
import Footer from '../../Components/Footer';
import SEO from '../../Components/SEO';
import { linkFor } from '../../Utils/usage';

import {
    Container,
    Content,
    EmptyState,
    RelatedGrid,
    RelatedSection,
    SectionHeader,
    SupportCard,
} from './styles';

interface Props {
    app_id: string;
}

const App: React.FC = () => {
    const { app_id } = useParams<{ app_id: string }>();

    const app = useMemo(() => {
        if (!app_id) return undefined;

        const findedApp = apps.find((a) => {
            if (
                a.id === app_id.toLowerCase() ||
                a.friendlyPackageName === app_id.toLowerCase()
            ) {
                return true;
            }
            return false;
        });

        return findedApp;
    }, [app_id]);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [app_id]);

    const canonicalUrl = useMemo(() => {
        if (!app) return undefined;
        return `https://douglasndm.dev/app/${app.friendlyPackageName || app.id}`;
    }, [app]);

    const appSchema = useMemo(() => {
        if (!app) return undefined;

        const platforms: string[] = [];
        if (app.GooglePlay) platforms.push('Android');
        if (app.AppStore) platforms.push('iOS');
        if (app.MSStoreID) platforms.push('Windows');

        const tagsLower = app.tags.toLowerCase();
        let category = 'UtilitiesApplication';
        if (tagsLower.includes('jogo') || tagsLower.includes('game')) {
            category = 'GameApplication';
        } else if (app.friendlyPackageName === 'teams') {
            category = 'BusinessApplication';
        }

        const appPageUrl = `https://douglasndm.dev/app/${app.friendlyPackageName || app.id}`;
        const imageUrl = `https://douglasndm.dev/${(app.socialImage ?? app.logo).replace(/^\.?\//, '')}`;

        return {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: app.name,
            description: app.description,
            applicationCategory: category,
            operatingSystem:
                platforms.length > 0 ? platforms.join(', ') : 'Android, iOS',
            offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'BRL',
            },
            image: imageUrl,
            url: appPageUrl,
            ...(app.GooglePlay ? { downloadUrl: app.GooglePlay } : {}),
            ...(app.AppStore ? { installUrl: app.AppStore } : {}),
        };
    }, [app]);

    const relatedApps = useMemo(
        () =>
            apps.filter((currentApp) => currentApp.id !== app?.id).slice(0, 3),
        [app]
    );

    return (
        <Container>
            {app ? (
                <SEO
                    title={app.name}
                    description={app.description}
                    keywords={app.tags}
                    canonicalUrl={canonicalUrl}
                    image={app.socialImage ?? app.logo}
                    imageAlt={`Logo do aplicativo ${app.name}`}
                    schemaJson={appSchema}
                />
            ) : (
                <SEO
                    title="App não encontrado"
                    description="O aplicativo solicitado não foi encontrado ou mudou de endereço."
                    noIndex
                />
            )}

            <Header />

            <Content>
                {app ? (
                    <>
                        <AppItem App={app} variant="hero" />

                        <SupportCard accentColor={app.backgroundColor}>
                            <div>
                                <strong>Quer saber mais sobre este app?</strong>
                                <p>
                                    Use os links oficiais para download ou
                                    visite a página completa do produto para ver
                                    detalhes extras.
                                </p>
                            </div>

                            {app.MoreInfoURL ? (
                                <a
                                    href={app.MoreInfoURL}
                                    onClick={(event) => {
                                        event.currentTarget.href = linkFor(
                                            app.MoreInfoURL,
                                            app.UmamiLink
                                        );
                                    }}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Abrir site oficial
                                </a>
                            ) : (
                                <Link to="/">Voltar para todos os apps</Link>
                            )}
                        </SupportCard>

                        <RelatedSection>
                            <SectionHeader>
                                <h2>Outros apps</h2>
                                <Link to="/">Ver catálogo completo</Link>
                            </SectionHeader>

                            <RelatedGrid>
                                {relatedApps.map((relatedApp) => (
                                    <li key={relatedApp.id}>
                                        <AppItem App={relatedApp} />
                                    </li>
                                ))}
                            </RelatedGrid>
                        </RelatedSection>
                    </>
                ) : (
                    <EmptyState>
                        <h1>App não encontrado</h1>
                        <p>
                            O item que você tentou abrir não está disponível ou
                            mudou de endereço.
                        </p>
                        <Link to="/">Voltar para a home</Link>
                    </EmptyState>
                )}
            </Content>

            <Footer />
        </Container>
    );
};

export default App;
