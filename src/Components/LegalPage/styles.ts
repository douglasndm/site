import styled from 'styled-components';

export const Container = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
`;

export const Content = styled.main`
    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    padding: 1.5rem 1.25rem 4rem;
    flex: 1;
`;

export const LegalCard = styled.article`
    padding: clamp(1.5rem, 3.5vw, 3rem);
    border-radius: 24px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.backgroundElevated};
    box-shadow: 0 10px 30px -12px ${({ theme }) => theme.colors.shadow};
`;

export const IntroLabel = styled.span`
    display: inline-flex;
    align-items: center;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.backgroundAccent};
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

export const Languages = styled.nav`
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 1rem;
    font-size: 0.95rem;

    a {
        padding: 0.25rem 0;
        color: ${({ theme }) => theme.colors.textMuted};

        &:hover {
            color: ${({ theme }) => theme.colors.primary};
        }

        &[aria-current] {
            color: ${({ theme }) => theme.colors.primary};
            font-weight: 700;
            border-bottom: 2px solid currentColor;
        }
    }
`;

export const IntroTitle = styled.h1`
    margin-top: 1rem;
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(1.8rem, 4vw, 2.75rem);
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.03em;
`;

export const IntroText = styled.p`
    max-width: 65ch;
    margin-top: 0.75rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 1.05rem;
    line-height: 1.7;
`;

export const Dates = styled.p`
    margin-top: 0.75rem;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.9rem;

    a {
        text-decoration: underline;
    }
`;

export const Summary = styled.section`
    margin-top: 1.75rem;
    padding: 1.25rem 1.5rem;
    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.backgroundAccent};
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.65;

    h2 {
        color: ${({ theme }) => theme.colors.text};
        font-size: 1.1rem;
        font-weight: 700;
    }

    p {
        font-size: 0.88rem;
    }

    ul {
        margin-top: 0.75rem;
        padding-left: 1.25rem;
        list-style: disc;
    }

    li + li {
        margin-top: 0.4rem;
    }

    a {
        color: ${({ theme }) => theme.colors.primary};
        font-weight: 600;
        text-decoration: underline;
    }

    strong {
        color: ${({ theme }) => theme.colors.text};
    }
`;

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 2.5rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    @media (max-width: 900px) {
        grid-template-columns: minmax(0, 1fr);
        gap: 1.5rem;
    }
`;

export const Toc = styled.nav`
    align-self: start;
    position: sticky;
    top: 6rem;
    font-size: 0.9rem;

    strong {
        color: ${({ theme }) => theme.colors.text};
    }

    ol {
        margin-top: 0.5rem;
    }

    a {
        display: block;
        padding: 0.3rem 0;
        color: ${({ theme }) => theme.colors.textMuted};
        line-height: 1.4;

        &:hover {
            color: ${({ theme }) => theme.colors.primary};
        }
    }

    @media (max-width: 900px) {
        position: static;
    }
`;

export const Prose = styled.div`
    max-width: 70ch;
    color: ${({ theme }) => theme.colors.textMuted};
    overflow-wrap: anywhere;

    section {
        scroll-margin-top: 6rem;
    }

    section + section {
        margin-top: 2.25rem;
    }

    h2 {
        color: ${({ theme }) => theme.colors.text};
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: -0.02em;
    }

    p,
    li {
        font-size: 1rem;
        line-height: 1.75;
    }

    p,
    ul {
        margin-top: 1rem;
    }

    ul {
        padding-left: 1.5rem;
        list-style: disc;
    }

    li + li {
        margin-top: 0.5rem;
    }

    a {
        color: ${({ theme }) => theme.colors.primary};
        font-weight: 600;
        text-decoration: underline;
    }

    strong {
        color: ${({ theme }) => theme.colors.text};
    }
`;
