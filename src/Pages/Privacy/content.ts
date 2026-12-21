import { LEGAL, LegalDocument } from '../../Data/legal';

const CONTACT = `[${LEGAL.contactEmail}](mailto:${LEGAL.contactEmail})`;

export const PRIVACY: LegalDocument = {
    title: 'Política de Privacidade',
    intro:
        'O que o site douglasndm.dev e os aplicativos e jogos publicados por ele coletam, para quê, com quem compartilhamos, por quanto tempo guardamos e como você exerce os seus direitos.',
    summary: [
        'Cada aplicativo coleta coisas diferentes. A seção [O que cada aplicativo coleta](#apps) explica como ler a lista, app por app.',
        'Não vendemos os seus dados pessoais.',
        'Os aplicativos gratuitos mostram anúncios. As redes de anúncio (Unity e Google) recebem dados do aparelho para exibi-los e medi-los.',
        'Os nossos jogos têm ranking: o nome de jogador e a pontuação aparecem para os outros jogadores. Não use o seu nome verdadeiro.',
        'Nos jogos, a análise de uso só é ligada com autorização. No Tropijet, ela fica sempre desligada para menores de 13 anos.',
        `Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail ${CONTACT}.`,
    ],
    sections: [
        {
            id: 'controller',
            title: 'Quem é o responsável pelos seus dados',
            blocks: [
                `**1.1.** O controlador dos dados pessoais é **${LEGAL.company}**, inscrito no CNPJ sob o nº **${LEGAL.document}**, com endereço em ${LEGAL.address} (“douglasndm”, “nós”).`,
                `**1.2.** Encarregado pelo tratamento de dados (DPO): ${LEGAL.dpo}, pelo e-mail ${CONTACT}.`,
                '**1.3.** Esta Política vale para o site douglasndm.dev e para estes aplicativos: [Tropijet](#tropijet), [Jogo da Velha Multiplayer](#tictactoe), [Tabuada](#tabuada), [DeepVoid](#deepvoid) e [The Pet Gallery](#petgallery). Ela complementa os [Termos de Uso](/terms).',
                '**1.4.** Alguns produtos têm política própria, que vale no lugar desta: [Controle de Validade](https://controledevalidades.com/politica-de-privacidade/), [Playtrax](https://playtrax.app/privacy) e [Vod2Clips](https://vod2clips.live/privacy).',
            ],
        },
        {
            id: 'apps',
            title: 'O que cada aplicativo coleta',
            blocks: [
                'As próximas seções mostram os dados de cada aplicativo. Além deles, todo serviço acessado pela internet recebe o seu **endereço IP** e informações técnicas do aparelho, como modelo, sistema, idioma e versão do aplicativo.',
                'Os dados que ficam **só no seu aparelho** (como volume, moedas do jogo e preferências) não são enviados para nós. Em geral, somem quando você desinstala o aplicativo ou limpa os dados dele, salvo cópias de segurança feitas pelo próprio sistema do aparelho.',
            ],
        },
        {
            id: 'tropijet',
            title: 'Tropijet',
            blocks: [
                'Jogo de corrida de jet ski. Não pede cadastro, e-mail nem senha.',
                {
                    items: [
                        '**Ano de nascimento:** perguntado na primeira abertura, para tratar crianças de forma diferente. Fica só no seu aparelho.',
                        '**Conta anônima (Unity):** ao abrir o jogo, é criado um identificador de jogador, sem nome real, e-mail ou telefone.',
                        '**Ranking (Unity):** a pontuação e o nome de jogador aparecem para todos. O nome é gerado automaticamente; quem tem 13 anos ou mais pode trocá-lo nas configurações.',
                        '**Corrida online (Unity), opcional:** ao correr com outra pessoa, ela vê o seu nome de jogador, o visual do seu jet ski e do piloto, a sua posição na pista e a sua pontuação. Os servidores da Unity fazem a ligação entre os aparelhos e recebem o endereço IP e a conta anônima. Não há conversa por texto ou voz. A pontuação também vale para o ranking; nós não guardamos as posições nem com quem você correu.',
                        '**Configurações remotas (Unity):** o jogo consulta o serviço da Unity para saber quais funções estão ligadas, informando a conta anônima, a versão do jogo e dados técnicos do aparelho.',
                        '**Análise de uso (Unity Analytics e Google Analytics para Firebase), só com a sua autorização:** resultado das corridas (pontos, moedas, duração e causa do fim), itens obtidos na loja do jogo, vídeos premiados assistidos e receita dos anúncios exibidos, junto com um identificador da instalação e dados do aparelho.',
                        '**Anúncios (Unity LevelPlay e Unity Ads):** veja a seção [Anúncios](#ads).',
                    ],
                },
                '**Se você não autorizar**, o jogo funciona normalmente: a análise de uso fica desligada e os anúncios são pedidos sem personalização. Você pode mudar de ideia nos Ajustes do jogo, em **Privacidade**.',
                '**De 13 a 17 anos**, a autorização vale só para a análise de uso: os anúncios são sempre pedidos sem personalização. Anúncios personalizados dependem de ter 18 anos ou mais e de autorizar.',
                '**Menores de 13 anos** não veem esse pedido: a análise de uso fica sempre desligada, não há anúncios no Android, no iPhone os anúncios são marcados como destinados a crianças, e o nome, no ranking e na corrida online, é o automático.',
            ],
        },
        {
            id: 'tictactoe',
            title: 'Jogo da Velha Multiplayer',
            blocks: [
                'Jogo para toda a família, tratado por nós como destinado a crianças. Não pede cadastro.',
                {
                    items: [
                        '**Apelido:** fica no aparelho e é enviado quando você joga online (o adversário o vê) ou usa o ranking (todos o veem).',
                        '**Partidas online (Photon):** apelido, sala, jogadas e endereço IP, para conectar os jogadores.',
                        '**Ranking (Unity):** conta anônima criada quando o ranking é usado, apelido e número de vitórias online.',
                        '**Análise de uso (Unity Analytics e Google Analytics para Firebase):** desligada até que um adulto autorize, depois de passar por uma verificação para responsáveis.',
                        '**Anúncios (Unity LevelPlay, Unity Ads e Google AdMob):** marcados como destinados a crianças.',
                    ],
                },
            ],
        },
        {
            id: 'tabuada',
            title: 'Tabuada',
            blocks: [
                'Aplicativo educativo, tratado por nós como destinado a crianças. Não pede cadastro.',
                {
                    items: [
                        '**Ranking (Unity):** conta anônima criada quando o ranking é usado, apelido e pontuação, que aparecem para todos.',
                        '**Compra para remover anúncios:** feita pela loja do aparelho. Recebemos apenas a confirmação da compra, nunca os dados do cartão.',
                        '**Análise de uso (Unity Analytics e Google Analytics para Firebase):** desligada até que um adulto autorize, depois de passar por uma verificação para responsáveis.',
                        '**Anúncios (Unity LevelPlay, Unity Ads e Google AdMob):** marcados como destinados a crianças.',
                    ],
                },
            ],
        },
        {
            id: 'deepvoid',
            title: 'DeepVoid',
            blocks: [
                'Guia de ciência espacial, com avisos de quando a Estação Espacial Internacional (ISS) passa perto de você. Não pede cadastro.',
                {
                    items: [
                        '**Localização (opcional):** com a sua permissão, enviamos a latitude e a longitude do aparelho ao nosso servidor enquanto você usa o aplicativo, em geral no máximo uma vez por hora. Guardamos só a posição mais recente, para avisar quando a ISS estiver perto. O aplicativo não pede localização em segundo plano.',
                        '**Registro do aparelho:** identificador da instalação, código de notificações do Firebase, idioma, sistema e data do último acesso. As notificações só aparecem com a sua permissão.',
                        '**Mapas:** o serviço de mapas do aparelho (Google ou Apple) recebe os dados necessários para mostrar o mapa.',
                        '**Análise de uso (Google Analytics para Firebase), desempenho e relatórios de erro (Sentry):** inclui a reprodução de uma parte das sessões (telas visitadas e toques), para entender falhas.',
                        '**Anúncios (Google AdMob):** veja a seção [Anúncios](#ads).',
                    ],
                },
                'Você pode retirar as permissões de localização e notificações nas configurações do aparelho. A última posição enviada continua guardada até você pedir a exclusão.',
            ],
        },
        {
            id: 'petgallery',
            title: 'The Pet Gallery',
            blocks: [
                'Fotos de cães e gatos e uma área opcional para acompanhar os seus pets. As fotos podem ser vistas sem conta.',
                {
                    items: [
                        '**Conta (opcional):** login pelo Firebase, com e-mail e senha, Google ou Apple. Recebemos o identificador da conta, o e-mail e, quando informado, o nome.',
                        '**Dados dos pets:** nome, espécie, raça, nascimento, peso, observações de saúde e vacinas que você cadastrar.',
                        '**Aparelho:** marca, modelo, sistema, identificador do aparelho, código de notificações, versão do aplicativo e data do último acesso, guardados junto da conta.',
                        '**Análise de uso (Google Analytics para Firebase) e relatórios de erro (Sentry):** os relatórios podem conter o identificador da instalação e, se você tiver entrado, o nome e o e-mail.',
                        '**Fotos:** a permissão serve para salvar imagens na sua galeria. Não enviamos as suas fotos para nós. As imagens de cães e gatos vêm de serviços externos, que recebem o seu endereço IP.',
                        '**Anúncios (Google AdMob):** veja a seção [Anúncios](#ads).',
                    ],
                },
                'Você pode **excluir a conta no próprio aplicativo**, na tela de perfil. Isso apaga o login, os dados do aparelho ligados a ela e os pets cadastrados. Os relatórios de erro e a análise de uso já registrados seguem os prazos da seção [Por quanto tempo guardamos](#retention).',
            ],
        },
        {
            id: 'site',
            title: 'O site e os cookies',
            blocks: [
                '**8.1.** O site não tem cadastro. Ele guarda no seu navegador a escolha de tema claro ou escuro.',
                '**8.2. Google Analytics:** mede as visitas (páginas vistas, origem da visita, navegador e região aproximada) com cookies e identificadores.',
                '**8.3. Google AdSense:** o Google e os parceiros dele podem usar cookies para exibir e medir anúncios, inclusive personalizados com base nas suas visitas a este e a outros sites. Veja [como o Google usa esses dados](https://policies.google.com/technologies/partner-sites?hl=pt-BR).',
                '**8.4. Google Fonts:** as letras do site são carregadas dos servidores do Google, que recebem o seu endereço IP.',
                '**8.5. Como recusar:** bloqueie ou apague os cookies nas configurações do navegador, desative a personalização na [Central de anúncios do Google](https://myadcenter.google.com/) ou instale o [complemento que desativa o Google Analytics](https://tools.google.com/dlpage/gaoptout?hl=pt-BR). O site continua funcionando.',
            ],
        },
        {
            id: 'ads',
            title: 'Anúncios',
            blocks: [
                '**9.1.** Os anúncios ajudam a manter os aplicativos gratuitos. Para exibi-los, medi-los e evitar fraudes, as redes podem receber o endereço IP, a localização aproximada deduzida dele, informações do aparelho, o identificador de publicidade (quando disponível) e o que aconteceu com o anúncio, como exibição e clique.',
                '**9.2.** Redes usadas: **Unity LevelPlay (ironSource) e Unity Ads** nos jogos, e **Google AdMob** no Jogo da Velha, na Tabuada, no DeepVoid e no The Pet Gallery. Elas também tratam esses dados conforme as próprias políticas, indicadas na seção [Com quem compartilhamos](#sharing).',
                '**9.3. Vídeos premiados:** no Tropijet, você pode escolher assistir a um vídeo para ganhar uma recompensa. A entrega da recompensa só entra na análise de uso se você a tiver autorizado.',
                '**9.4. Crianças:** no Jogo da Velha, na Tabuada e no Tropijet (para menores de 13 anos), informamos às redes que o público é infantil, para que não personalizem os anúncios. No Android, o Tropijet não mostra nenhum anúncio para menores de 13 anos. No Tropijet, quem tem de 13 a 17 anos também recebe só anúncios pedidos sem personalização. As redes ainda recebem dados técnicos, como o endereço IP, para exibir e medir o anúncio.',
                '**9.5. Suas escolhas:** no iOS, o rastreamento entre aplicativos depende da permissão da Apple, que você pode mudar nos ajustes de privacidade do aparelho. No Android, você pode apagar o identificador de publicidade nas configurações de privacidade. No Tropijet, use também a opção Privacidade, nos Ajustes do jogo.',
            ],
        },
        {
            id: 'purpose',
            title: 'Para que usamos os dados e com que base legal',
            blocks: [
                {
                    items: [
                        '**Fazer os aplicativos funcionarem** (conta, ranking, partidas e corridas online, pets cadastrados e compras): execução de contrato (LGPD, art. 7º, V).',
                        '**Localização, notificações e demais permissões do aparelho:** consentimento (art. 7º, I).',
                        '**Análise de uso nos jogos:** consentimento, dado no próprio jogo e, no Jogo da Velha e na Tabuada, por um adulto responsável.',
                        '**Análise de uso no DeepVoid, no The Pet Gallery e no site:** legítimo interesse em entender o uso e melhorar os produtos (art. 7º, IX).',
                        '**Anúncios personalizados no Tropijet:** consentimento, dado no próprio jogo por quem tem 18 anos ou mais.',
                        '**Demais anúncios:** legítimo interesse em manter os produtos gratuitos, respeitadas as permissões do aparelho e as escolhas da seção [Anúncios](#ads).',
                        '**Corrigir erros, manter a segurança e evitar fraudes e trapaças:** legítimo interesse.',
                        '**Responder aos seus pedidos, cumprir a lei e defender direitos:** cumprimento de obrigação legal e exercício regular de direitos (art. 7º, II e VI).',
                    ],
                },
                'Você pode se opor aos usos baseados no legítimo interesse, como explica a seção [Seus direitos](#rights).',
            ],
        },
        {
            id: 'sharing',
            title: 'Com quem compartilhamos',
            blocks: [
                '**Não vendemos os seus dados pessoais.** Compartilhamos o necessário com estes serviços, conforme o aplicativo:',
                {
                    items: [
                        '**Unity:** conta anônima, ranking, corrida online e configurações remotas do Tropijet, Unity Analytics e anúncios (LevelPlay e Unity Ads). [Política da Unity](https://unity.com/legal/privacy-policy) e [política para jogadores](https://unity.com/legal/game-player-and-app-user-privacy-policy).',
                        '**Google:** Firebase (análise de uso, notificações, login e banco de dados do The Pet Gallery), AdMob, AdSense, Google Analytics, mapas e fontes. [Política do Google](https://policies.google.com/privacy?hl=pt-BR).',
                        '**Photon (Exit Games):** partidas online do Jogo da Velha. [Política da Photon](https://www.photonengine.com/terms/privacyandcookiepolicy).',
                        '**App Store, Google Play e Microsoft Store:** distribuição dos aplicativos e compras. A Apple e o Google também cuidam do login e das notificações, quando usados.',
                        '**Sentry:** relatórios de erro do DeepVoid e do The Pet Gallery. [Política da Sentry](https://sentry.io/privacy/).',
                        '**Provedores de hospedagem** do site e dos nossos servidores.',
                    ],
                },
                'Também podemos compartilhar dados com **autoridades públicas**, quando a lei ou uma ordem judicial exigir, para **defender direitos**, ou em uma **venda ou transferência** de um aplicativo, mantidas as garantias desta Política.',
                'O nome de jogador e a pontuação do ranking são **públicos** dentro do jogo. Na corrida online do Tropijet, quem corre com você também vê o visual e a posição do seu jet ski.',
            ],
        },
        {
            id: 'international',
            title: 'Transferência internacional',
            blocks: [
                'Vários desses serviços guardam dados fora do Brasil, principalmente nos Estados Unidos e na União Europeia. Essas transferências seguem o art. 33 da LGPD e se apoiam nas cláusulas contratuais e garantias de proteção de dados oferecidas por eles.',
            ],
        },
        {
            id: 'retention',
            title: 'Por quanto tempo guardamos',
            blocks: [
                {
                    items: [
                        '**Conta e pets do The Pet Gallery:** até você excluir a conta.',
                        '**Conta anônima, nome e pontuação nos rankings:** enquanto o ranking existir ou até você pedir a exclusão.',
                        '**Registro do aparelho e última posição no DeepVoid:** enquanto o serviço de avisos existir ou até você pedir a exclusão.',
                        '**Análise de uso, anúncios e relatórios de erro:** pelos prazos de cada serviço indicado na seção [Com quem compartilhamos](#sharing).',
                        '**Mensagens de contato:** pelo tempo necessário para atender ao pedido e comprovar o atendimento.',
                        '**Dados que a lei manda guardar:** pelo prazo legal.',
                    ],
                },
                'Desinstalar um aplicativo apaga o que está no aparelho, mas não o que já foi enviado. Para isso, peça a exclusão.',
            ],
        },
        {
            id: 'children',
            title: 'Crianças e adolescentes',
            blocks: [
                '**14.1.** O Jogo da Velha e a Tabuada são tratados como destinados a crianças. O Tropijet pode ser jogado por todas as idades e pergunta o ano de nascimento para proteger os menores de 13 anos e não personalizar anúncios para menores de 18.',
                '**14.2.** Nesses casos, **não pedimos** nome completo, e-mail, telefone, fotos, contatos ou localização precisa, e **não ligamos** a análise de uso sem a autorização de um adulto (no Tropijet, ela nem é oferecida a menores de 13 anos).',
                '**14.3.** O que ainda é tratado é o necessário para o jogo funcionar: a conta anônima, a pontuação, o nome no ranking, os dados das partidas e corridas online e os dados técnicos para exibir anúncios não personalizados.',
                '**14.4. Aos responsáveis:** no Jogo da Velha e na Tabuada, o apelido digitado aparece para outros jogadores. Oriente a criança a não usar nome, escola, idade ou outro dado que a identifique. No Tropijet, menores de 13 anos podem usar a corrida online, sempre com o nome automático e sem conversa.',
                `**14.5.** O The Pet Gallery e o DeepVoid não são dirigidos a crianças. Se uma criança tiver enviado dados pessoais sem autorização, avise pelo e-mail ${CONTACT} e nós os apagaremos.`,
                '**14.6.** Pais e responsáveis podem pedir acesso ou exclusão dos dados da criança, ou retirar uma autorização, a qualquer momento.',
            ],
        },
        {
            id: 'security',
            title: 'Segurança',
            blocks: [
                'Adotamos medidas técnicas e administrativas para proteger os dados, como conexões criptografadas e acesso restrito. Nenhum sistema é totalmente seguro. Se houver um incidente com risco ou dano relevante, avisaremos os titulares afetados e a Agência Nacional de Proteção de Dados (ANPD), como exige o art. 48 da LGPD.',
            ],
        },
        {
            id: 'rights',
            title: 'Seus direitos',
            blocks: [
                '**16.1.** Pela LGPD (art. 18), você pode pedir:',
                {
                    items: [
                        'confirmação de que tratamos os seus dados e acesso a eles;',
                        'correção de dados incompletos, inexatos ou desatualizados;',
                        'anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;',
                        'portabilidade dos dados;',
                        'eliminação dos dados tratados com o seu consentimento;',
                        'informação sobre com quem compartilhamos os dados;',
                        'informação sobre a possibilidade de não consentir e as consequências disso;',
                        'revogação do consentimento;',
                        'oposição a um tratamento feito com base no legítimo interesse, quando houver descumprimento da lei.',
                    ],
                },
                `**16.2. Como pedir:** escreva para ${CONTACT} e diga qual é o aplicativo. Como a maioria deles não tem cadastro, informe também o que ajude a encontrar os seus dados, como o nome que aparece no ranking. Podemos pedir uma confirmação de que os dados são seus.`,
                '**16.3.** Respondemos em até 15 dias. Alguns dados podem ser mantidos quando a lei exigir ou permitir.',
                '**16.4.** Você também pode reclamar à [ANPD](https://www.gov.br/anpd). Se você mora em outro país, pode ter outros direitos pela lei local e exercê-los pelo mesmo canal.',
            ],
        },
        {
            id: 'changes',
            title: 'Alterações desta Política',
            blocks: [
                'Podemos atualizar esta Política, por exemplo quando um aplicativo ganhar uma função nova. A versão em vigor fica sempre nesta página, com a data no topo. Mudanças importantes serão avisadas no site ou nos aplicativos.',
            ],
        },
        {
            id: 'law',
            title: 'Lei aplicável e contato',
            blocks: [
                `**18.1.** Esta Política segue as leis do Brasil, em especial a Lei nº 13.709/2018 (LGPD) e a Lei nº 12.965/2014 (Marco Civil da Internet). Fica eleito o foro da Comarca de ${LEGAL.forum}, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.`,
                `**18.2.** Contato e encarregado (${LEGAL.dpo}): ${CONTACT}.`,
                `${LEGAL.company} · CNPJ ${LEGAL.document} · ${LEGAL.address}`,
            ],
        },
    ],
};
