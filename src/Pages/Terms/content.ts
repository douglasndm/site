import { LEGAL, LegalDocument } from '../../Data/legal';

const CONTACT = `[${LEGAL.contactEmail}](mailto:${LEGAL.contactEmail})`;

export const TERMS: LegalDocument = {
    title: 'Termos de Uso',
    intro:
        'As regras para usar o site douglasndm.dev e os aplicativos e jogos publicados por ele.',
    summary: [
        'Você pode usar os aplicativos para fins pessoais, respeitando a lei e os outros jogadores.',
        'Os aplicativos gratuitos mostram anúncios. Os vídeos premiados são opcionais e dão recompensas dentro do jogo.',
        'Moedas e itens dos jogos não têm valor em dinheiro.',
        'As compras são feitas pela loja do seu aparelho, que também cuida da cobrança e dos pedidos de reembolso.',
        'Nomes ofensivos e pontuações obtidas com trapaça podem ser removidos do ranking.',
        'Crianças devem usar os aplicativos com o acompanhamento de um responsável.',
    ],
    sections: [
        {
            id: 'acceptance',
            title: 'Quem somos e a que estes Termos se aplicam',
            blocks: [
                `**1.1.** O site e os aplicativos são oferecidos por **${LEGAL.company}**, inscrito no CNPJ sob o nº **${LEGAL.document}**, com endereço em ${LEGAL.address} (“douglasndm”, “nós”).`,
                '**1.2.** Estes Termos valem para o site douglasndm.dev e para o Tropijet, o Jogo da Velha Multiplayer, a Tabuada, o DeepVoid e o The Pet Gallery (“Aplicativos”).',
                '**1.3.** Alguns produtos têm termos próprios, que valem no lugar destes: [Controle de Validade](https://controledevalidades.com/termos-de-uso/), [Playtrax](https://playtrax.app/terms) e [Vod2Clips](https://vod2clips.live/terms).',
                '**1.4.** Ao usar o site ou os Aplicativos, você concorda com estes Termos. O tratamento de dados pessoais é explicado na [Política de Privacidade](/privacy). Se não concordar, não use os Aplicativos.',
            ],
        },
        {
            id: 'eligibility',
            title: 'Quem pode usar',
            blocks: [
                '**2.1.** Menores de 18 anos devem usar os Aplicativos com autorização e acompanhamento dos pais ou responsáveis, que aceitam estes Termos por eles.',
                '**2.2.** O Tropijet, o Jogo da Velha e a Tabuada podem ser usados por crianças. O DeepVoid e o The Pet Gallery não são dirigidos a elas.',
                '**2.3.** Informe a idade correta quando um Aplicativo perguntar. A resposta define as proteções aplicadas a crianças.',
            ],
        },
        {
            id: 'license',
            title: 'Licença de uso',
            blocks: [
                '**3.1.** Você recebe uma licença pessoal, limitada, não exclusiva, intransferível e revogável para instalar e usar os Aplicativos para fins não comerciais.',
                '**3.2.** Os Aplicativos, as marcas, as imagens, os sons e o código pertencem a nós ou a quem nos licenciou. Estes Termos não transferem nenhum desses direitos.',
            ],
        },
        {
            id: 'conduct',
            title: 'Uso proibido',
            blocks: [
                'É proibido:',
                {
                    items: [
                        'usar os Aplicativos para algo ilegal ou que viole direitos de outras pessoas;',
                        'trapacear, alterar pontuações ou usar robôs e programas que mudem o funcionamento dos jogos;',
                        'copiar, modificar, revender ou distribuir os Aplicativos, ou fazer engenharia reversa, salvo quando a lei permitir;',
                        'atacar, sobrecarregar ou tentar acessar sem autorização os nossos sistemas ou os de outros usuários;',
                        'gerar cliques ou exibições falsas de anúncios.',
                    ],
                },
            ],
        },
        {
            id: 'ranking',
            title: 'Nomes, rankings e partidas online',
            blocks: [
                '**5.1.** O nome de jogador e a pontuação aparecem para outras pessoas. Não use o seu nome completo nem dados que identifiquem você ou outra pessoa.',
                '**5.2.** Não são permitidos nomes ofensivos, discriminatórios ou sexuais, que se passem por outra pessoa ou que violem marcas.',
                '**5.3.** Podemos trocar ou remover nomes, apagar pontuações e bloquear o acesso ao ranking e às partidas online quando estas regras forem descumpridas. Os rankings também podem ser reiniciados.',
                `**5.4.** Para denunciar um nome ou pedir a revisão de uma decisão, escreva para ${CONTACT}.`,
            ],
        },
        {
            id: 'virtual-items',
            title: 'Moedas e itens dos jogos',
            blocks: [
                '**6.1.** As moedas, os visuais e as recompensas existem só dentro do jogo. Não têm valor em dinheiro e não podem ser vendidos, trocados por dinheiro ou transferidos.',
                '**6.2.** O progresso pode ficar guardado só no seu aparelho. Nesse caso, desinstalar o jogo, limpar os dados ou trocar de aparelho pode apagá-lo, e não conseguimos recuperá-lo.',
                '**6.3.** Podemos ajustar preços em moedas, recompensas e regras para equilibrar o jogo.',
            ],
        },
        {
            id: 'ads',
            title: 'Anúncios',
            blocks: [
                '**7.1.** Os Aplicativos gratuitos podem mostrar anúncios de terceiros. Quem anuncia é responsável pelo conteúdo, pelos produtos e pelas ofertas.',
                '**7.2.** Os vídeos premiados são opcionais. A recompensa é entregue quando a rede de anúncios confirma que o vídeo foi assistido e depende de haver um anúncio disponível.',
                `**7.3.** Se encontrar um anúncio inadequado, principalmente para crianças, avise-nos pelo e-mail ${CONTACT}.`,
            ],
        },
        {
            id: 'purchases',
            title: 'Compras',
            blocks: [
                '**8.1.** Quando houver compras em um Aplicativo, como a remoção de anúncios na Tabuada, elas são feitas pela loja do aparelho, com o preço mostrado antes da confirmação.',
                '**8.2.** A cobrança e os pedidos de reembolso seguem as regras da loja. Isso não reduz os seus direitos pela lei, inclusive o de desistir em até 7 dias, quando aplicável (art. 49 do Código de Defesa do Consumidor).',
                '**8.3.** Responsáveis podem bloquear compras feitas por crianças nas configurações da loja.',
            ],
        },
        {
            id: 'account',
            title: 'Conta no The Pet Gallery',
            blocks: [
                '**9.1.** A conta é opcional. Você é responsável por manter o seu login seguro e pelos dados que cadastrar.',
                '**9.2.** Você pode excluir a conta a qualquer momento no próprio aplicativo.',
                '**9.3.** As informações sobre vacinas e saúde dos pets servem para organização e **não substituem um veterinário**.',
            ],
        },
        {
            id: 'third-parties',
            title: 'Serviços e links de terceiros',
            blocks: [
                'Os Aplicativos dependem de serviços de outras empresas, como Unity, Google, Apple, Microsoft e Photon, que têm termos próprios. O site e os Aplicativos também podem ter links para páginas que não controlamos. A inclusão de um link não significa que recomendamos o conteúdo.',
            ],
        },
        {
            id: 'availability',
            title: 'Disponibilidade e mudanças',
            blocks: [
                '**11.1.** Trabalhamos para manter tudo funcionando, mas não garantimos funcionamento sem interrupções ou erros. As funções online dependem de internet e de serviços de terceiros.',
                '**11.2.** Podemos alterar, suspender ou encerrar funções e Aplicativos, respeitados os seus direitos de consumidor sobre o que tiver comprado.',
                '**11.3.** Os conteúdos informativos, como os do DeepVoid, podem ter erros ou ficar desatualizados. Os horários e as posições da Estação Espacial são estimativas.',
            ],
        },
        {
            id: 'liability',
            title: 'Responsabilidade',
            blocks: [
                '**12.1.** Na medida permitida pela lei, não respondemos por danos causados por mau uso dos Aplicativos, por falhas de internet, do aparelho ou de serviços de terceiros, ou por fatos fora do nosso controle.',
                '**12.2.** Nada nestes Termos exclui ou limita direitos que a lei garante ao consumidor, nem a nossa responsabilidade quando a lei não permite essa limitação.',
            ],
        },
        {
            id: 'termination',
            title: 'Suspensão e encerramento',
            blocks: [
                '**13.1.** Você pode parar de usar os Aplicativos quando quiser, desinstalando-os.',
                '**13.2.** Podemos suspender o acesso às funções online em caso de violação destes Termos ou da lei, de forma proporcional à gravidade.',
            ],
        },
        {
            id: 'changes',
            title: 'Alterações destes Termos',
            blocks: [
                'Podemos atualizar estes Termos. A versão em vigor fica sempre nesta página, com a data no topo. Mudanças importantes serão avisadas no site ou nos Aplicativos.',
            ],
        },
        {
            id: 'law',
            title: 'Lei aplicável e contato',
            blocks: [
                `**15.1.** Estes Termos seguem as leis do Brasil. Fica eleito o foro da Comarca de ${LEGAL.forum}, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.`,
                `**15.2.** Dúvidas, denúncias e pedidos: ${CONTACT}.`,
                `${LEGAL.company} · CNPJ ${LEGAL.document} · ${LEGAL.address}`,
            ],
        },
    ],
};
