import { LegalDocument } from '../../Data/legal';
import { Language } from '../../Data/languages';

/** Suporte do Tropijet. As lojas apontam para cá, e a exclusão de conta do Google Play usa #delete-account. */
export const SUPPORT: Record<Language, LegalDocument> = {
    'pt-br': {
        title: 'Suporte do Tropijet',
        intro:
            'Precisa de ajuda? Escreva para suporte@douglasndm.dev. Conte qual é o aparelho e o que aconteceu. Nunca envie senhas nem dados do cartão.',
        summary: [],
        sections: [
            {
                id: 'progress',
                title: 'Perdi meu progresso ou troquei de aparelho',
                blocks: [
                    'Abra **Ajustes > Conta** e use **Conectar** (Play Games ou Game Center) ou **Entrar** (conta Unity), com a mesma conta de antes. Se o jogo perguntar qual progresso manter, escolha **Manter da conta**. Quem jogou só como convidado e desinstalou o jogo não consegue recuperar o progresso.',
                ],
            },
            {
                id: 'purchase',
                title: 'Comprei e não recebi',
                blocks: [
                    'Abra a loja de moedas e espere alguns segundos, com internet: o jogo tenta entregar de novo sozinho. Para "Remover anúncios" e o pacote inicial, toque em **Restaurar compras**. Moedas já entregues não são restauradas. Se não resolver, escreva para nós com a data da compra e o código do pedido.',
                ],
            },
            {
                id: 'refund',
                title: 'Quero um reembolso',
                blocks: [
                    'Quem cobra e devolve o dinheiro é a loja: peça pela Google Play ou, no iPhone, em [reportaproblem.apple.com](https://reportaproblem.apple.com).',
                ],
            },
            {
                id: 'delete-account',
                title: 'Excluir a conta e os dados',
                blocks: [
                    '**No jogo:** abra **Ajustes > Conta > Excluir conta** e confirme. A exclusão começa na hora e não pode ser desfeita.',
                    '**Sem o jogo instalado:** escreva para [suporte@douglasndm.dev](mailto:suporte@douglasndm.dev) com o assunto “Excluir conta do Tropijet” e diga o nome que aparecia no jogo. Podemos pedir mais algum dado para confirmar que a conta é sua.',
                    {
                        items: [
                            '**É apagado:** o progresso (moedas, itens, conquistas e números das corridas), o nome e a pontuação no ranking, a conta de jogador e as ligações dela com o Play Games, o Game Center ou a conta Unity.',
                            '**Continua guardado:** o registro das compras, enquanto for preciso para evitar fraudes e cumprir a lei, e a análise de uso já enviada, pelos prazos da [Política de Privacidade](/privacy#retention).',
                            '**Fica com outras empresas:** os dados do Play Games, do Game Center e da conta Unity em si são excluídos no Google, na Apple e na Unity.',
                        ],
                    },
                ],
            },
            {
                id: 'children',
                title: 'Menores de 13 anos',
                blocks: [
                    'Crianças jogam como convidadas, sem login e sem compras. Pais e responsáveis podem pedir acesso ou exclusão dos dados por e-mail.',
                ],
            },
            {
                id: 'offensive-name',
                title: 'Nome ofensivo no ranking',
                blocks: ['Escreva para nós com o nome e uma captura de tela.'],
            },
        ],
    },
    en: {
        title: 'Tropijet support',
        intro:
            'Need help? Write to suporte@douglasndm.dev. Tell us your device and what happened. Never send passwords or card details.',
        summary: [],
        sections: [
            {
                id: 'progress',
                title: 'I lost my progress or changed devices',
                blocks: [
                    "Open **Settings > Account** and use **Connect** (Play Games or Game Center) or **Sign in** (Unity account) with the same account as before. If the game asks which progress to keep, choose **Keep the account's**. If you only played as a guest and uninstalled the game, the progress cannot be recovered.",
                ],
            },
            {
                id: 'purchase',
                title: 'I paid but got nothing',
                blocks: [
                    'Open the coin shop and wait a few seconds while online: the game tries to deliver again by itself. For "Remove ads" and the starter pack, tap **Restore purchases**. Coins that were already delivered are not restored. If that does not help, write to us with the purchase date and the order number.',
                ],
            },
            {
                id: 'refund',
                title: 'I want a refund',
                blocks: [
                    'The store charges and refunds you: ask on Google Play or, on iPhone, at [reportaproblem.apple.com](https://reportaproblem.apple.com).',
                ],
            },
            {
                id: 'delete-account',
                title: 'Delete my account and data',
                blocks: [
                    '**In the game:** open **Settings > Account > Delete account** and confirm. Deletion starts right away and cannot be undone.',
                    '**Without the game installed:** write to [suporte@douglasndm.dev](mailto:suporte@douglasndm.dev) with the subject “Delete Tropijet account” and tell us the name shown in the game. We may ask for more information to confirm the account is yours.',
                    {
                        items: [
                            '**Deleted:** your progress (coins, items, achievements and race numbers), your name and score in the ranking, the player account and its links to Play Games, Game Center or the Unity account.',
                            '**Kept:** the purchase record, for as long as needed to prevent fraud and comply with the law, and usage analytics already sent, for the periods in the [Privacy Policy](/en/privacy#retention).',
                            '**Held by other companies:** Play Games and Game Center data and the Unity account itself are deleted with Google, Apple and Unity.',
                        ],
                    },
                ],
            },
            {
                id: 'children',
                title: 'Children under 13',
                blocks: [
                    'Children play as guests, with no sign-in and no purchases. Parents and guardians can ask for access to the data or its deletion by email.',
                ],
            },
            {
                id: 'offensive-name',
                title: 'Offensive name in the ranking',
                blocks: ['Write to us with the name and a screenshot.'],
            },
        ],
    },
    es: {
        title: 'Soporte de Tropijet',
        intro:
            '¿Necesitas ayuda? Escribe a suporte@douglasndm.dev. Cuéntanos qué dispositivo usas y qué pasó. Nunca envíes contraseñas ni datos de la tarjeta.',
        summary: [],
        sections: [
            {
                id: 'progress',
                title: 'Perdí mi progreso o cambié de dispositivo',
                blocks: [
                    'Abre **Ajustes > Cuenta** y usa **Conectar** (Play Games o Game Center) o **Entrar** (cuenta de Unity) con la misma cuenta de antes. Si el juego pregunta qué progreso conservar, elige **Conservar el de la cuenta**. Si solo jugaste como invitado y desinstalaste el juego, el progreso no se puede recuperar.',
                ],
            },
            {
                id: 'purchase',
                title: 'Pagué y no recibí nada',
                blocks: [
                    'Abre la tienda de monedas y espera unos segundos con conexión: el juego intenta entregar de nuevo por sí solo. Para "Quitar anuncios" y el paquete inicial, toca **Restaurar compras**. Las monedas ya entregadas no se restauran. Si no se resuelve, escríbenos con la fecha de la compra y el número de pedido.',
                ],
            },
            {
                id: 'refund',
                title: 'Quiero un reembolso',
                blocks: [
                    'La tienda cobra y devuelve el dinero: pídelo en Google Play o, en iPhone, en [reportaproblem.apple.com](https://reportaproblem.apple.com).',
                ],
            },
            {
                id: 'delete-account',
                title: 'Eliminar la cuenta y los datos',
                blocks: [
                    '**En el juego:** abre **Ajustes > Cuenta > Eliminar cuenta** y confirma. La eliminación empieza de inmediato y no se puede deshacer.',
                    '**Sin el juego instalado:** escribe a [suporte@douglasndm.dev](mailto:suporte@douglasndm.dev) con el asunto “Eliminar cuenta de Tropijet” y dinos el nombre que aparecía en el juego. Podemos pedirte algún dato más para confirmar que la cuenta es tuya.',
                    {
                        items: [
                            '**Se borra:** el progreso (monedas, objetos, logros y números de las carreras), el nombre y la puntuación del ranking, la cuenta de jugador y sus vínculos con Play Games, Game Center o la cuenta de Unity.',
                            '**Se conserva:** el registro de las compras, mientras sea necesario para evitar fraudes y cumplir la ley, y el análisis de uso ya enviado, durante los plazos de la [Política de Privacidad](/es/privacy#retention).',
                            '**Lo tienen otras empresas:** los datos de Play Games y de Game Center y la propia cuenta de Unity se eliminan en Google, Apple y Unity.',
                        ],
                    },
                ],
            },
            {
                id: 'children',
                title: 'Menores de 13 años',
                blocks: [
                    'Los niños juegan como invitados, sin inicio de sesión y sin compras. Los padres y tutores pueden pedir acceso a los datos o su eliminación por correo.',
                ],
            },
            {
                id: 'offensive-name',
                title: 'Nombre ofensivo en el ranking',
                blocks: ['Escríbenos con el nombre y una captura de pantalla.'],
            },
        ],
    },
};
