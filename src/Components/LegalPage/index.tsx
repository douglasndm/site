import React from 'react';
import { Link } from 'react-router';

import Footer from '../Footer';
import Header from '../Header';
import UsageChoice from '../UsageChoice';
import { Language, LANGUAGES } from '../../Data/languages';
import { LEGAL, LegalBlock, LegalDocument } from '../../Data/legal';

import {
    Container,
    Content,
    Dates,
    IntroLabel,
    IntroText,
    IntroTitle,
    Languages,
    Layout,
    LegalCard,
    Prose,
    Summary,
    Toc,
} from './styles';

const LABELS: Record<
    Language,
    {
        legalDocument: string;
        effective: string;
        updated: string;
        summary: string;
        summaryNote: string;
        onThisPage: string;
        languages: string;
        /** Aviso das versões traduzidas; {original} é o link da versão em português. */
        translation?: string;
    }
> = {
    'pt-br': {
        legalDocument: 'Documento legal',
        effective: 'Vigência',
        updated: 'Última atualização',
        summary: 'Resumo em linguagem simples',
        summaryNote: 'Não substitui o texto completo.',
        onThisPage: 'Nesta página',
        languages: 'Idioma',
    },
    en: {
        legalDocument: 'Legal document',
        effective: 'Effective',
        updated: 'Last updated',
        summary: 'Summary in plain language',
        summaryNote: 'It does not replace the full text.',
        onThisPage: 'On this page',
        languages: 'Language',
        translation:
            'This is a translation of the [Portuguese version]({original}), which prevails if there is any difference between them.',
    },
    es: {
        legalDocument: 'Documento legal',
        effective: 'Vigencia',
        updated: 'Última actualización',
        summary: 'Resumen en lenguaje sencillo',
        summaryNote: 'No sustituye el texto completo.',
        onThisPage: 'En esta página',
        languages: 'Idioma',
        translation:
            'Esta es una traducción de la [versión en portugués]({original}), que prevalece si hay alguna diferencia entre ellas.',
    },
};

function formatDate(date: string, language: Language): string {
    return new Intl.DateTimeFormat(language, {
        dateStyle: 'long',
        timeZone: 'UTC',
    }).format(new Date(date));
}

const INLINE = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;

/** Converte **negrito** e [link](endereço) em elementos. */
function renderInline(text: string): React.ReactNode[] {
    const nodes: React.ReactNode[] = [];
    let last = 0;

    for (const match of text.matchAll(INLINE)) {
        const [raw, bold, label, href] = match;
        const { index } = match;

        if (index > last) nodes.push(text.slice(last, index));

        if (bold) {
            nodes.push(<strong key={index}>{renderInline(bold)}</strong>);
        } else if (href.startsWith('/')) {
            nodes.push(
                <Link key={index} to={href}>
                    {label}
                </Link>
            );
        } else if (href.startsWith('#') || href.startsWith('mailto:')) {
            nodes.push(
                <a key={index} href={href}>
                    {label}
                </a>
            );
        } else {
            nodes.push(
                <a key={index} href={href} target="_blank" rel="noreferrer">
                    {label}
                </a>
            );
        }

        last = index + raw.length;
    }

    if (last < text.length) nodes.push(text.slice(last));

    return nodes;
}

const Block: React.FC<{ block: LegalBlock; language: Language }> = ({
    block,
    language,
}) => {
    if (typeof block === 'string') return <p>{renderInline(block)}</p>;
    if ('widget' in block) return <UsageChoice language={language} />;

    return (
        <ul>
            {block.items.map((item) => (
                <li key={item}>{renderInline(item)}</li>
            ))}
        </ul>
    );
};

function blockKey(block: LegalBlock): string {
    if (typeof block === 'string') return block;
    return 'widget' in block ? block.widget : block.items[0];
}

interface LegalPageProps {
    document: LegalDocument;
    language?: Language;
    /** Caminho do documento em cada idioma, quando há traduções. */
    translations?: Record<Language, string>;
    /** Etiqueta de uma página de ajuda: sem ela, é documento legal, com datas. */
    helpLabel?: string;
    /** Tags de SEO da página. */
    children?: React.ReactNode;
}

/** Layout dos textos legais: datas, resumo, índice e seções numeradas. */
const LegalPage: React.FC<LegalPageProps> = ({
    document,
    language = 'pt-br',
    translations,
    helpLabel,
    children,
}) => {
    const labels = LABELS[language];

    return (
        <Container>
            {children}

            <Header />

            <Content>
                <LegalCard>
                    <IntroLabel>{helpLabel ?? labels.legalDocument}</IntroLabel>
                    {translations && (
                        <Languages aria-label={labels.languages}>
                            {LANGUAGES.map(({ code, name }) => (
                                <Link
                                    key={code}
                                    to={translations[code]}
                                    lang={code}
                                    hrefLang={code}
                                    aria-current={
                                        code === language ? 'page' : undefined
                                    }
                                >
                                    {name}
                                </Link>
                            ))}
                        </Languages>
                    )}
                    <IntroTitle>{document.title}</IntroTitle>
                    {!helpLabel && (
                        <>
                            <Dates>
                                {labels.effective}:{' '}
                                {formatDate(LEGAL.effectiveAt, language)} ·{' '}
                                {labels.updated}:{' '}
                                {formatDate(LEGAL.updatedAt, language)}
                            </Dates>
                            {labels.translation && translations && (
                                <Dates>
                                    {renderInline(
                                        labels.translation.replace(
                                            '{original}',
                                            translations['pt-br']
                                        )
                                    )}
                                </Dates>
                            )}
                        </>
                    )}
                    <IntroText>{document.intro}</IntroText>

                    {document.summary.length > 0 && (
                        <Summary>
                            <h2>{labels.summary}</h2>
                            <p>{labels.summaryNote}</p>
                            <ul>
                                {document.summary.map((item) => (
                                    <li key={item}>{renderInline(item)}</li>
                                ))}
                            </ul>
                        </Summary>
                    )}

                    <Layout>
                        <Toc aria-label={labels.onThisPage}>
                            <strong>{labels.onThisPage}</strong>
                            <ol>
                                {document.sections.map((section, index) => (
                                    <li key={section.id}>
                                        <a href={`#${section.id}`}>
                                            {index + 1}. {section.title}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </Toc>

                        <Prose>
                            {document.sections.map((section, index) => (
                                <section key={section.id} id={section.id}>
                                    <h2>
                                        {index + 1}. {section.title}
                                    </h2>
                                    {section.blocks.map((block) => (
                                        <Block
                                            key={blockKey(block)}
                                            block={block}
                                            language={language}
                                        />
                                    ))}
                                </section>
                            ))}
                        </Prose>
                    </Layout>
                </LegalCard>
            </Content>

            <Footer />
        </Container>
    );
};

export default LegalPage;
