import React from 'react';
import { Link } from 'react-router';

import Footer from '../Footer';
import Header from '../Header';
import { LEGAL, LegalBlock, LegalDocument } from '../../Data/legal';

import {
    Container,
    Content,
    Dates,
    IntroLabel,
    IntroText,
    IntroTitle,
    Layout,
    LegalCard,
    Prose,
    Summary,
    Toc,
} from './styles';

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

const Block: React.FC<{ block: LegalBlock }> = ({ block }) =>
    typeof block === 'string' ? (
        <p>{renderInline(block)}</p>
    ) : (
        <ul>
            {block.items.map((item) => (
                <li key={item}>{renderInline(item)}</li>
            ))}
        </ul>
    );

interface LegalPageProps {
    document: LegalDocument;
    /** Tags de SEO da página. */
    children?: React.ReactNode;
}

/** Layout dos textos legais: datas, resumo, índice e seções numeradas. */
const LegalPage: React.FC<LegalPageProps> = ({ document, children }) => (
    <Container>
        {children}

        <Header />

        <Content>
            <LegalCard>
                <IntroLabel>Documento legal</IntroLabel>
                <IntroTitle>{document.title}</IntroTitle>
                <Dates>
                    Vigência: {LEGAL.effectiveAt} · Última atualização:{' '}
                    {LEGAL.updatedAt}
                </Dates>
                <IntroText>{document.intro}</IntroText>

                <Summary>
                    <h2>Resumo em linguagem simples</h2>
                    <p>Não substitui o texto completo.</p>
                    <ul>
                        {document.summary.map((item) => (
                            <li key={item}>{renderInline(item)}</li>
                        ))}
                    </ul>
                </Summary>

                <Layout>
                    <Toc aria-label="Nesta página">
                        <strong>Nesta página</strong>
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
                                        key={
                                            typeof block === 'string'
                                                ? block
                                                : block.items[0]
                                        }
                                        block={block}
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

export default LegalPage;
