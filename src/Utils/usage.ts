/**
 * Contagem de visitas no Umami, instalado nos nossos servidores. O envio é
 * direto para a API dele: sem o script do Umami, sem cookies e só no domínio de
 * produção (o ID não é segredo).
 */
const COLLECT_URL = 'https://go.douglasndm.dev/api/g';
const WEBSITE_ID = '56b70753-c84c-4212-a7ff-2e12f4c97b33';
const PRODUCTION_HOST = 'douglasndm.dev';

/** Escolha feita na Política de Privacidade; sem ela, vale o padrão da região. */
const CHOICE_KEY = 'douglasndm:usage';

export type UsageChoice = 'on' | 'off';

type EventData = Record<string, string>;

/** Fusos do Espaço Econômico Europeu fora de `Europe/`. */
const CONSENT_TIME_ZONES = [
    'Atlantic/Azores',
    'Atlantic/Canary',
    'Atlantic/Faroe',
    'Atlantic/Madeira',
    'Atlantic/Reykjavik',
    'Africa/Ceuta',
    'Arctic/Longyearbyen',
    'Asia/Nicosia',
    'Asia/Famagusta',
    'America/Cayenne',
    'America/Guadeloupe',
    'America/Martinique',
    'Indian/Mayotte',
    'Indian/Reunion',
];

/** Na Europa, ou quando o fuso não diz onde a pessoa está, só conta quem ligar. */
export function needsConsent(timeZone: string | undefined): boolean {
    if (!timeZone || !timeZone.includes('/')) return true;
    return (
        /^(Europe|Etc)\//.test(timeZone) ||
        CONSENT_TIME_ZONES.includes(timeZone)
    );
}

export function isUsageAllowed(
    choice: UsageChoice | null,
    timeZone: string | undefined
): boolean {
    return choice ? choice === 'on' : !needsConsent(timeZone);
}

/** Vale quando o navegador bloqueia o localStorage: até recarregar a página. */
let memoryChoice: UsageChoice | null = null;

function readChoice(): UsageChoice | null {
    try {
        const saved = window.localStorage.getItem(CHOICE_KEY);
        if (saved === 'on' || saved === 'off') return saved;
    } catch {
        // armazenamento bloqueado
    }
    return memoryChoice;
}

export function saveUsageChoice(choice: UsageChoice): void {
    memoryChoice = choice;
    try {
        window.localStorage.setItem(CHOICE_KEY, choice);
    } catch {
        // armazenamento bloqueado: vale a memória
    }
}

export function isUsageOn(): boolean {
    let timeZone: string | undefined;
    try {
        timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
        // sem fuso: trata como região que exige aceite
    }
    return isUsageAllowed(readChoice(), timeZone);
}

/** Caminho sem a barra final e, da query, só as marcas de campanha (`utm_*`). */
export function usageUrl(pathname: string, search: string): string {
    const tags = new URLSearchParams();
    new URLSearchParams(search).forEach((value, key) => {
        if (key.startsWith('utm_')) tags.set(key, value);
    });
    const query = tags.toString();
    return `${pathname.replace(/\/+$/, '') || '/'}${query ? `?${query}` : ''}`;
}

/** De onde a pessoa veio, sem a query; nada quando veio do próprio site. */
export function externalReferrer(
    referrer: string,
    origin: string
): string | undefined {
    try {
        const url = new URL(referrer);
        return url.origin === origin
            ? undefined
            : `${url.origin}${url.pathname}`;
    } catch {
        return undefined;
    }
}

/**
 * Endereço de um botão no momento do clique: o link do Umami, que conta o clique
 * no servidor e redireciona, ou o destino direto para quem não é contado.
 */
export function linkFor(target: string, umamiLink: string | undefined): string {
    const isCounted =
        window.location.hostname === PRODUCTION_HOST && isUsageOn();
    return umamiLink && isCounted ? umamiLink : target;
}

/** Mantém a visita junta entre as páginas; fica só na memória. */
let visitToken: string | null = null;

async function send(hit: {
    name?: string;
    data?: EventData;
    referrer?: string;
}): Promise<void> {
    if (window.location.hostname !== PRODUCTION_HOST || !isUsageOn()) return;

    try {
        const response = await fetch(COLLECT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(visitToken ? { 'x-umami-cache': visitToken } : {}),
            },
            body: JSON.stringify({
                type: 'event',
                payload: {
                    website: WEBSITE_ID,
                    hostname: PRODUCTION_HOST,
                    url: usageUrl(
                        window.location.pathname,
                        window.location.search
                    ),
                    language: navigator.language,
                    screen: `${window.screen.width}x${window.screen.height}`,
                    ...hit,
                },
            }),
            // O envio termina mesmo que a pessoa saia da página (loja, /direct).
            keepalive: true,
            credentials: 'omit',
        });
        const answer = await response.json();
        if (typeof answer?.cache === 'string') visitToken = answer.cache;
    } catch {
        // A contagem nunca pode atrapalhar o site.
    }
}

/** @param landing primeira página desta visita, a única com site de origem. */
export function trackPageView(landing: boolean): void {
    send({
        referrer: landing
            ? externalReferrer(document.referrer, window.location.origin)
            : undefined,
    });
}

export function trackEvent(
    name: 'store_link_opened' | 'direct_link_opened',
    data: EventData
): void {
    send({ name, data });
}
