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
        'No Tropijet, o login e as compras são opcionais. O progresso fica guardado em servidores, ligado a um identificador de jogador, e você pode excluir a conta no próprio jogo.',
        'Nos jogos, a análise de uso só é ligada com autorização. No Tropijet, ela e os relatórios de falha ficam sempre desligados para menores de 13 anos.',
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
                'Os dados que ficam **só no seu aparelho** (como volume e preferências) não são enviados para nós. Em geral, somem quando você desinstala o aplicativo ou limpa os dados dele, salvo cópias de segurança feitas pelo próprio sistema do aparelho.',
            ],
        },
        {
            id: 'tropijet',
            title: 'Tropijet',
            blocks: [
                'Jogo de corrida de jet ski. Dá para jogar sem cadastro, e-mail ou senha: o login é opcional.',
                {
                    items: [
                        '**Ano de nascimento:** perguntado na primeira abertura, para tratar crianças de forma diferente. Fica só no seu aparelho.',
                        '**Conta de jogador (Unity):** ao abrir o jogo, é criado um identificador de jogador, sem nome real, e-mail ou telefone. Sem login, ela é uma conta de convidado.',
                        '**Google Play Games (Android), a partir de 13 anos:** se você usa o Play Games no aparelho, o jogo se conecta a ele ao abrir, para recuperar o seu progresso. Recebemos o identificador de jogador do Play Games e o ligamos à sua conta de jogador. As conquistas liberadas são enviadas ao Google e podem aparecer no seu perfil do Play Games, conforme as configurações dele. Depois de sair ou excluir a conta no jogo, a ligação só volta se você tocar em Conectar.',
                        '**Game Center (iPhone e iPad), a partir de 13 anos:** se você usa o Game Center no aparelho, o jogo se conecta a ele ao abrir, para recuperar o seu progresso. Recebemos o identificador de jogador do Game Center e o ligamos à sua conta de jogador. As conquistas liberadas são enviadas à Apple e podem aparecer no seu perfil do Game Center, conforme as configurações dele. Depois de sair ou excluir a conta no jogo, a ligação só volta se você tocar em Conectar.',
                        '**Login com a conta Unity, opcional, a partir de 13 anos:** feito no navegador, na página da Unity, que cuida do e-mail e da senha. Recebemos só um identificador da conta, nunca o e-mail ou a senha.',
                        '**Progresso (Unity):** moedas, itens, compras entregues, conquistas e números das corridas (pontuação, moedas, duração, raspadas, uso do vídeo para continuar e dias jogados) ficam em servidores da Unity, ligados à conta de jogador. Servem para guardar o progresso, liberar conquistas e evitar trapaças.',
                        '**Compras, opcionais, a partir de 13 anos:** feitas e cobradas pela Google Play ou pela App Store. Nunca recebemos os dados do cartão. O nosso servidor envia o código da compra à loja para confirmá-la e guarda o produto, um código derivado da compra e os identificadores dos jogadores que a receberam, para entregar, restaurar e evitar fraudes.',
                        '**Dados de compra enviados à Unity:** a ferramenta de compras da Unity envia a ela informações da sessão, quando o jogo abre: identificadores da instalação, da sessão e do jogador (no iPhone e no iPad, também o identificador que a Apple dá ao aparelho para os nossos aplicativos), dados técnicos do aparelho, a sua resposta à tela de privacidade e a localização aproximada, estimada pelo endereço IP. Quando há compra, envia também produto, preço e recibo. Esse envio não pode ser desligado e não depende da sua autorização; se você recusar, a recusa vai indicada e o identificador de publicidade não é incluído.',
                        '**Ranking (Unity):** a pontuação e o nome de jogador aparecem para todos. O nome é gerado automaticamente; quem tem 13 anos ou mais pode trocá-lo nas configurações. Ao salvar um nome novo, o servidor do jogo o envia ao nosso próprio filtro de palavras proibidas, que só o confere e não o guarda.',
                        '**Corrida online (Unity), opcional:** ao correr com outra pessoa, ela vê o seu nome de jogador, o visual do seu jet ski e do piloto, a sua posição na pista e a sua pontuação. Os servidores da Unity fazem a ligação entre os aparelhos e recebem o endereço IP e a conta de jogador. Não há conversa por texto ou voz. A pontuação também vale para o ranking; nós não guardamos as posições nem com quem você correu.',
                        '**Configurações remotas (Unity):** o jogo consulta o serviço da Unity para saber quais funções estão ligadas, informando a conta de jogador, a versão do jogo e dados técnicos do aparelho.',
                        '**Análise de uso (Unity Analytics e Google Analytics para Firebase), só com a sua autorização:** resultado das corridas (pontos, moedas, duração e causa do fim), itens obtidos na loja do jogo, vídeos premiados assistidos e receita dos anúncios exibidos, junto com um identificador da instalação e dados do aparelho.',
                        '**Relatórios de falha (Firebase Crashlytics), só com a mesma autorização:** quando o jogo falha, enviamos ao Google o ponto do código em que ele parou, o estado do jogo, o modelo e o sistema do aparelho e identificadores da instalação, para corrigir o problema. Sem a autorização, nada é enviado, e o que ficou guardado no aparelho é apagado na próxima vez que o jogo abrir.',
                        '**Anúncios (Unity LevelPlay e Unity Ads):** veja a seção [Anúncios](#ads).',
                    ],
                },
                '**Se você não autorizar**, o jogo funciona normalmente: a análise de uso e os relatórios de falha ficam desligados e os anúncios são pedidos sem personalização. Você pode mudar de ideia nos Ajustes do jogo, em **Privacidade**.',
                '**De 13 a 17 anos**, a autorização vale só para a análise de uso e os relatórios de falha: os anúncios são sempre pedidos sem personalização. Anúncios personalizados dependem de ter 18 anos ou mais e de autorizar.',
                '**Menores de 13 anos** não veem esse pedido: a análise de uso e os relatórios de falha ficam sempre desligados, o jogo não mostra anúncios, e o nome, no ranking e na corrida online, é o automático. O login (Play Games, Game Center ou conta Unity) e as compras com dinheiro não são oferecidos a eles. O Google Play Games e o Game Center só são iniciados depois da pergunta da idade, e nunca para eles. A ferramenta de compras da Unity ainda envia a ela os dados da sessão descritos acima.',
                '**Excluir a conta:** no jogo, abra **Ajustes > Conta > Excluir conta**. Isso apaga o progresso, o nome e a pontuação do ranking, a conta de jogador e as ligações dela com o Play Games, o Game Center ou a conta Unity. Se você já desinstalou o jogo, peça pelo e-mail da seção [Seus direitos](#rights). Continuam guardados o registro das compras, para evitar fraudes, e a análise de uso já enviada, pelos prazos da seção [Por quanto tempo guardamos](#retention). Os dados do Play Games, do Game Center e da conta Unity em si são excluídos no Google, na Apple e na Unity.',
                '**Trocar de conta:** ao entrar em outra conta, você escolhe qual progresso manter. O progresso que ficar para trás pode continuar guardado, ligado ao identificador antigo, até você pedir a exclusão.',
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
                '**8.1.** O site não tem cadastro. Ele guarda no seu navegador a escolha de tema claro ou escuro e, se você mexer nela, a da contagem própria (item 8.6).',
                '**8.2. Google Analytics:** mede as visitas (páginas vistas, origem da visita, navegador e região aproximada) com cookies e identificadores.',
                '**8.3. Google AdSense:** o Google e os parceiros dele podem usar cookies para exibir e medir anúncios, inclusive personalizados com base nas suas visitas a este e a outros sites. Veja [como o Google usa esses dados](https://policies.google.com/technologies/partner-sites?hl=pt-BR).',
                '**8.4. Google Fonts:** as letras do site são carregadas dos servidores do Google, que recebem o seu endereço IP.',
                '**8.5. Como recusar:** bloqueie ou apague os cookies nas configurações do navegador, desative a personalização na [Central de anúncios do Google](https://myadcenter.google.com/) ou instale o [complemento que desativa o Google Analytics](https://tools.google.com/dlpage/gaoptout?hl=pt-BR). O site continua funcionando.',
                '**8.6. Contagem própria (Umami):** também contamos as páginas abertas, os cliques nas lojas de aplicativos, o site de origem e a campanha do link, o idioma, o tipo de aparelho, sistema e navegador, o tamanho da tela e a localização aproximada (país, estado e cidade, obtida do endereço IP) em uma ferramenta instalada nos nossos próprios servidores. Ela não usa cookies, e não guardamos o endereço IP: ele e os dados do navegador servem para gerar um código de visita, que muda todo mês. Não compartilhamos esses dados nem os usamos para anúncios. A contagem acontece por padrão; se o fuso horário do navegador for da Europa, ela fica desligada até você ligar. Você pode mudar isso aqui:',
                { widget: 'usage-choice' },
            ],
        },
        {
            id: 'ads',
            title: 'Anúncios',
            blocks: [
                '**9.1.** Os anúncios ajudam a manter os aplicativos gratuitos. Para exibi-los, medi-los e evitar fraudes, as redes podem receber o endereço IP, a localização aproximada deduzida dele, informações do aparelho, o identificador de publicidade (quando disponível) e o que aconteceu com o anúncio, como exibição e clique.',
                '**9.2.** Redes usadas: **Unity LevelPlay (ironSource) e Unity Ads** nos jogos, e **Google AdMob** no Jogo da Velha, na Tabuada, no DeepVoid e no The Pet Gallery. Elas também tratam esses dados conforme as próprias políticas, indicadas na seção [Com quem compartilhamos](#sharing).',
                '**9.3. Vídeos premiados:** no Tropijet, você pode escolher assistir a um vídeo para ganhar uma recompensa. A entrega da recompensa só entra na análise de uso se você a tiver autorizado.',
                '**9.4. Crianças:** no Jogo da Velha e na Tabuada, informamos às redes que o público é infantil, para que não personalizem os anúncios. O Tropijet não mostra nenhum anúncio para menores de 13 anos. No Tropijet, quem tem de 13 a 17 anos também recebe só anúncios pedidos sem personalização. As redes ainda recebem dados técnicos, como o endereço IP, para exibir e medir o anúncio.',
                '**9.5. Suas escolhas:** no iOS, o rastreamento entre aplicativos depende da permissão da Apple, que você pode mudar nos ajustes de privacidade do aparelho. No Android, você pode apagar o identificador de publicidade nas configurações de privacidade. No Tropijet, use também a opção Privacidade, nos Ajustes do jogo.',
            ],
        },
        {
            id: 'purpose',
            title: 'Para que usamos os dados e com que base legal',
            blocks: [
                {
                    items: [
                        '**Fazer os aplicativos funcionarem** (conta, login, progresso, conquistas, ranking, partidas e corridas online, pets cadastrados e compras): execução de contrato (LGPD, art. 7º, V).',
                        '**Localização, notificações e demais permissões do aparelho:** consentimento (art. 7º, I).',
                        '**Análise de uso nos jogos:** consentimento, dado no próprio jogo e, no Jogo da Velha e na Tabuada, por um adulto responsável.',
                        '**Relatórios de falha do Tropijet:** consentimento, dado no próprio jogo.',
                        '**Análise de uso no DeepVoid, no The Pet Gallery e no site:** legítimo interesse em entender o uso e melhorar os produtos (art. 7º, IX). Na Europa, a contagem própria do site depende do seu consentimento.',
                        '**Anúncios personalizados no Tropijet:** consentimento, dado no próprio jogo por quem tem 18 anos ou mais.',
                        '**Demais anúncios:** legítimo interesse em manter os produtos gratuitos, respeitadas as permissões do aparelho e as escolhas da seção [Anúncios](#ads).',
                        '**Corrigir erros, manter a segurança e evitar fraudes e trapaças, inclusive conferir e registrar compras:** legítimo interesse.',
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
                        '**Unity:** conta de jogador, login, progresso, ranking, corrida online, configurações remotas e dados de compra do Tropijet, Unity Analytics e anúncios (LevelPlay e Unity Ads). [Política da Unity](https://unity.com/legal/privacy-policy) e [política para jogadores](https://unity.com/legal/game-player-and-app-user-privacy-policy).',
                        '**Google:** Firebase (análise de uso, relatórios de falha do Tropijet, notificações, login e banco de dados do The Pet Gallery), Play Games (login e conquistas do Tropijet), AdMob, AdSense, Google Analytics, mapas e fontes. [Política do Google](https://policies.google.com/privacy?hl=pt-BR).',
                        '**Photon (Exit Games):** partidas online do Jogo da Velha. [Política da Photon](https://www.photonengine.com/terms/privacyandcookiepolicy).',
                        '**App Store, Google Play e Microsoft Store:** distribuição dos aplicativos, compras e, no Tropijet, confirmação das compras e Game Center (login e conquistas). A Apple e o Google também cuidam do login e das notificações, quando usados.',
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
                        '**Conta e progresso do Tropijet:** até você excluir a conta no jogo ou pedir a exclusão.',
                        '**Registro das compras do Tropijet:** enquanto for preciso para entregar e restaurar as compras, evitar fraudes e cumprir a lei, mesmo depois de excluída a conta.',
                        '**Dados da sessão enviados pela ferramenta de compras da Unity:** a Unity guarda os registros do serviço por 30 dias e os dados das transações pelo tempo necessário para operar o serviço.',
                        '**Conta anônima, nome e pontuação nos rankings:** enquanto o ranking existir ou até você pedir a exclusão.',
                        '**Registro do aparelho e última posição no DeepVoid:** enquanto o serviço de avisos existir ou até você pedir a exclusão.',
                        '**Relatórios de falha do Tropijet:** o Google guarda por 90 dias e depois começa a apagar.',
                        '**Análise de uso, anúncios e relatórios de erro:** pelos prazos de cada serviço indicado na seção [Com quem compartilhamos](#sharing).',
                        '**Contagem própria do site (item 8.6):** pelo tempo necessário para medir o uso, nos nossos servidores.',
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
                '**14.3.** O que ainda é tratado é o necessário para o jogo funcionar: a conta anônima ou de jogador, a pontuação, o nome no ranking, os dados das partidas e corridas online e os dados técnicos para exibir anúncios não personalizados. No Tropijet, também o progresso, as conquistas e os dados da sessão enviados pela ferramenta de compras da Unity.',
                '**14.4. Aos responsáveis:** no Jogo da Velha e na Tabuada, o apelido digitado aparece para outros jogadores. Oriente a criança a não usar nome, escola, idade ou outro dado que a identifique. No Tropijet, menores de 13 anos podem usar a corrida online, sempre com o nome automático e sem conversa, e não podem entrar em uma conta nem comprar com dinheiro no jogo.',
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
