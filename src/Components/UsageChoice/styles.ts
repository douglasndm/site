import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1rem;
    margin-top: 1rem;
    padding: 1rem;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.backgroundAccent};
    color: ${({ theme }) => theme.colors.text};
`;

export const Button = styled.button`
    padding: 0.6rem 1rem;
    border-radius: 10px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    background: transparent;
    color: ${({ theme }) => theme.colors.primary};
    font: inherit;
    font-weight: 700;
    cursor: pointer;
`;
