/**
 * Dados usados na Política de Privacidade (/privacy) e nos Termos de Uso (/terms).
 * Mudou o texto? Atualize `updatedAt` (e `effectiveAt`, quando a nova versão passar a valer).
 */
export const LEGAL = {
    site: 'douglasndm.dev',
    company: '53.887.686 DOUGLAS NUNES DE MATTOS',
    document: '53.887.686/0001-40',
    address: 'Rua B, 23, Botafogo, Macaé - RJ',
    dpo: 'Douglas Nunes de Mattos',
    forum: 'Macaé, Estado do Rio de Janeiro',
    contactEmail: 'suporte@douglasndm.dev',
    effectiveAt: '2026-12-28',
    updatedAt: '2026-12-28',
};

/**
 * Parágrafo, lista ou o botão que liga e desliga a contagem de visitas. O texto
 * aceita **negrito** e [link](endereço).
 */
export type LegalBlock =
    | string
    | { items: string[] }
    | { widget: 'usage-choice' };

export interface LegalSection {
    id: string;
    title: string;
    blocks: LegalBlock[];
}

export interface LegalDocument {
    title: string;
    intro: string;
    /** Pontos principais, em linguagem simples. */
    summary: string[];
    sections: LegalSection[];
}
