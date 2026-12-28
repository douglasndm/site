import { LEGAL, LegalDocument } from '../../Data/legal';

const CONTACT = `[${LEGAL.contactEmail}](mailto:${LEGAL.contactEmail})`;

/** Tradução de content.ts: mudou lá, mude aqui e em content.en.ts. */
export const PRIVACY_ES: LegalDocument = {
    title: 'Política de Privacidad',
    intro:
        'Qué recopilan el sitio douglasndm.dev y las aplicaciones y juegos que publica, para qué, con quién lo compartimos, cuánto tiempo lo guardamos y cómo puedes ejercer tus derechos.',
    summary: [
        'Cada aplicación recopila cosas distintas. La sección [Qué recopila cada aplicación](#apps) explica cómo leer la lista, aplicación por aplicación.',
        'No vendemos tus datos personales.',
        'Las aplicaciones gratuitas muestran anuncios. Las redes publicitarias (Unity y Google) reciben datos del dispositivo para mostrarlos y medirlos.',
        'Nuestros juegos tienen ranking: el nombre de jugador y la puntuación son visibles para los demás jugadores. No uses tu nombre real.',
        'En Tropijet, el inicio de sesión y las compras son opcionales. El progreso se guarda en servidores, vinculado a un identificador de jugador, y puedes eliminar la cuenta en el propio juego.',
        'En los juegos, el análisis de uso solo se activa con autorización. En Tropijet, este y los informes de fallos siempre están desactivados para menores de 13 años.',
        `Puedes pedir acceso, corrección o eliminación de tus datos escribiendo a ${CONTACT}.`,
    ],
    sections: [
        {
            id: 'controller',
            title: 'Quién es el responsable de tus datos',
            blocks: [
                `**1.1.** El responsable del tratamiento de los datos personales es **${LEGAL.company}**, registrado en Brasil con el CNPJ (identificación fiscal) n.º **${LEGAL.document}**, con domicilio en ${LEGAL.address}, Brasil (“douglasndm”, “nosotros”).`,
                `**1.2.** Delegado de protección de datos (DPO): ${LEGAL.dpo}, en el correo ${CONTACT}.`,
                '**1.3.** Esta Política se aplica al sitio douglasndm.dev y a estas aplicaciones: [Tropijet](#tropijet), [Jogo da Velha Multiplayer](#tictactoe) (tres en raya), [Tabuada](#tabuada) (tablas de multiplicar), [DeepVoid](#deepvoid) y [The Pet Gallery](#petgallery). Complementa los [Términos de Uso](/terms) (en portugués).',
                '**1.4.** Algunos productos tienen su propia política, que se aplica en lugar de esta: [Controle de Validade](https://controledevalidades.com/politica-de-privacidade/), [Playtrax](https://playtrax.app/privacy) y [Vod2Clips](https://vod2clips.live/privacy).',
            ],
        },
        {
            id: 'apps',
            title: 'Qué recopila cada aplicación',
            blocks: [
                'Las próximas secciones muestran los datos de cada aplicación. Además de ellos, todo servicio al que se accede por internet recibe tu **dirección IP** e información técnica del dispositivo, como modelo, sistema, idioma y versión de la aplicación.',
                'Los datos que quedan **solo en tu dispositivo** (como el volumen y las preferencias) no se nos envían. En general, desaparecen cuando desinstalas la aplicación o borras sus datos, salvo las copias de seguridad hechas por el propio sistema del dispositivo.',
            ],
        },
        {
            id: 'tropijet',
            title: 'Tropijet',
            blocks: [
                'Juego de carreras de jet ski. Se puede jugar sin registro, correo electrónico ni contraseña: el inicio de sesión es opcional.',
                {
                    items: [
                        '**Año de nacimiento:** se pregunta la primera vez que abres el juego, para tratar a los niños de forma diferente. Queda solo en tu dispositivo.',
                        '**Cuenta de jugador (Unity):** al abrir el juego, se crea un identificador de jugador, sin nombre real, correo electrónico ni teléfono. Si no inicias sesión, es una cuenta de invitado.',
                        '**Google Play Games (Android), a partir de 13 años:** si usas Play Games en el dispositivo, el juego se conecta a él al abrirse, para recuperar tu progreso. Recibimos tu identificador de jugador de Play Games y lo vinculamos a tu cuenta de jugador. Los logros desbloqueados se envían a Google y pueden aparecer en tu perfil de Play Games, según sus ajustes. Después de cerrar sesión o eliminar la cuenta en el juego, el vínculo solo vuelve si tocas Conectar.',
                        '**Game Center (iPhone y iPad), a partir de 13 años:** si usas Game Center en el dispositivo, el juego se conecta a él al abrirse, para recuperar tu progreso. Recibimos el identificador de jugador de Game Center y lo vinculamos a tu cuenta de jugador. Los logros desbloqueados se envían a Apple y pueden aparecer en tu perfil de Game Center, según su configuración. Después de cerrar sesión o eliminar la cuenta en el juego, el vínculo solo vuelve si tocas Conectar.',
                        '**Inicio de sesión con la cuenta de Unity, opcional, a partir de 13 años:** se hace en el navegador, en la página de Unity, que se encarga del correo electrónico y la contraseña. Solo recibimos un identificador de la cuenta, nunca el correo ni la contraseña.',
                        '**Progreso (Unity):** las monedas, los artículos, las compras entregadas, los logros y los números de las carreras (puntuación, monedas, duración, roces, uso del video para continuar y días jugados) se guardan en servidores de Unity, vinculados a la cuenta de jugador. Sirven para guardar el progreso, desbloquear logros y evitar trampas.',
                        '**Compras, opcionales, a partir de 13 años:** las realiza y cobra Google Play o la App Store. Nunca recibimos los datos de la tarjeta. Nuestro servidor envía el código de la compra a la tienda para confirmarla y guarda el producto, un código derivado de la compra y los identificadores de los jugadores que la recibieron, para entregar, restaurar y evitar fraudes.',
                        '**Datos de compra enviados a Unity:** la herramienta de compras de Unity le envía información de la sesión, cuando se abre el juego: identificadores de la instalación, de la sesión y del jugador (en iPhone y iPad, también el identificador que Apple da al dispositivo para nuestras aplicaciones), datos técnicos del dispositivo, tu respuesta a la pantalla de privacidad y la ubicación aproximada, estimada por la dirección IP. Cuando hay una compra, envía también el producto, el precio y el recibo. Este envío no se puede desactivar y no depende de tu autorización; si la rechazas, el rechazo va indicado y no se incluye el identificador de publicidad.',
                        '**Ranking (Unity):** la puntuación y el nombre de jugador son visibles para todos. El nombre se genera automáticamente; quien tiene 13 años o más puede cambiarlo en los ajustes. Al guardar un nombre nuevo, el servidor del juego lo envía a nuestro propio filtro de palabras prohibidas, que solo lo revisa y no lo guarda.',
                        '**Carrera online (Unity), opcional:** al correr con otra persona, ella ve tu nombre de jugador, el aspecto de tu jet ski y de tu piloto, tu posición en la pista y tu puntuación. Los servidores de Unity conectan los dispositivos y reciben la dirección IP y la cuenta de jugador. No hay chat de texto ni de voz. La puntuación también cuenta para el ranking; no guardamos las posiciones ni con quién corriste.',
                        '**Configuración remota (Unity):** el juego consulta el servicio de Unity para saber qué funciones están activadas, enviando la cuenta de jugador, la versión del juego y datos técnicos del dispositivo.',
                        '**Análisis de uso (Unity Analytics y Google Analytics para Firebase), solo con tu autorización:** resultado de las carreras (puntos, monedas, duración y causa del final), artículos obtenidos en la tienda del juego, videos con recompensa vistos e ingresos de los anuncios mostrados, junto con un identificador de la instalación y datos del dispositivo.',
                        '**Informes de fallos (Firebase Crashlytics), solo con la misma autorización:** cuando el juego falla, enviamos a Google el punto del código en el que se detuvo, el estado del juego, el modelo y el sistema del dispositivo e identificadores de la instalación, para corregir el problema. Sin la autorización no se envía nada, y lo que quedó guardado en el dispositivo se borra la próxima vez que se abre el juego.',
                        '**Anuncios (Unity LevelPlay y Unity Ads):** consulta la sección [Anuncios](#ads).',
                    ],
                },
                '**Si no lo autorizas**, el juego funciona con normalidad: el análisis de uso y los informes de fallos quedan desactivados y los anuncios se piden sin personalización. Puedes cambiar de opinión en los Ajustes del juego, en **Privacidad**.',
                '**De 13 a 17 años**, la autorización vale solo para el análisis de uso y los informes de fallos: los anuncios siempre se piden sin personalización. Los anuncios personalizados requieren tener 18 años o más y autorizarlos.',
                '**Los menores de 13 años** no ven esa solicitud: el análisis de uso y los informes de fallos siempre están desactivados, el juego no muestra anuncios, y el nombre, en el ranking y en la carrera online, es el automático. No se les ofrece el inicio de sesión (Play Games, Game Center o cuenta de Unity) ni las compras con dinero. Google Play Games y Game Center solo se inician después de la pregunta de la edad, y nunca para ellos. La herramienta de compras de Unity le sigue enviando los datos de la sesión descritos arriba.',
                '**Eliminar la cuenta:** en el juego, abre **Ajustes > Cuenta > Eliminar cuenta**. Eso borra el progreso, el nombre y la puntuación del ranking, la cuenta de jugador y sus vínculos con Play Games, Game Center o la cuenta de Unity. Si ya desinstalaste el juego, pídelo por el correo de la sección [Tus derechos](#rights). Se conservan el registro de las compras, para evitar fraudes, y el análisis de uso ya enviado, durante los plazos de la sección [Cuánto tiempo los guardamos](#retention). Los datos de Play Games y de Game Center y la propia cuenta de Unity se eliminan en Google, en Apple y en Unity.',
                '**Cambiar de cuenta:** al entrar en otra cuenta, eliges qué progreso conservar. El progreso que quede atrás puede seguir guardado, vinculado al identificador antiguo, hasta que pidas su eliminación.',
            ],
        },
        {
            id: 'tictactoe',
            title: 'Jogo da Velha Multiplayer',
            blocks: [
                'Juego de tres en raya para toda la familia, que tratamos como dirigido a niños. No pide registro.',
                {
                    items: [
                        '**Apodo:** queda en el dispositivo y se envía cuando juegas online (el rival lo ve) o usas el ranking (todos lo ven).',
                        '**Partidas online (Photon):** apodo, sala, jugadas y dirección IP, para conectar a los jugadores.',
                        '**Ranking (Unity):** cuenta anónima creada cuando se usa el ranking, apodo y número de victorias online.',
                        '**Análisis de uso (Unity Analytics y Google Analytics para Firebase):** desactivado hasta que un adulto lo autorice, después de pasar una verificación para responsables.',
                        '**Anuncios (Unity LevelPlay, Unity Ads y Google AdMob):** marcados como dirigidos a niños.',
                    ],
                },
            ],
        },
        {
            id: 'tabuada',
            title: 'Tabuada',
            blocks: [
                'Aplicación educativa de tablas de multiplicar, que tratamos como dirigida a niños. No pide registro.',
                {
                    items: [
                        '**Ranking (Unity):** cuenta anónima creada cuando se usa el ranking, apodo y puntuación, que son visibles para todos.',
                        '**Compra para quitar los anuncios:** se hace en la tienda del dispositivo. Solo recibimos la confirmación de la compra, nunca los datos de la tarjeta.',
                        '**Análisis de uso (Unity Analytics y Google Analytics para Firebase):** desactivado hasta que un adulto lo autorice, después de pasar una verificación para responsables.',
                        '**Anuncios (Unity LevelPlay, Unity Ads y Google AdMob):** marcados como dirigidos a niños.',
                    ],
                },
            ],
        },
        {
            id: 'deepvoid',
            title: 'DeepVoid',
            blocks: [
                'Guía de ciencia espacial, con avisos de cuándo la Estación Espacial Internacional (ISS) pasa cerca de ti. No pide registro.',
                {
                    items: [
                        '**Ubicación (opcional):** con tu permiso, enviamos la latitud y la longitud del dispositivo a nuestro servidor mientras usas la aplicación, en general como máximo una vez por hora. Guardamos solo la posición más reciente, para avisarte cuando la ISS esté cerca. La aplicación no pide la ubicación en segundo plano.',
                        '**Registro del dispositivo:** identificador de la instalación, código de notificaciones de Firebase, idioma, sistema y fecha del último acceso. Las notificaciones solo aparecen con tu permiso.',
                        '**Mapas:** el servicio de mapas del dispositivo (Google o Apple) recibe los datos necesarios para mostrar el mapa.',
                        '**Análisis de uso (Google Analytics para Firebase), rendimiento e informes de error (Sentry):** incluye la reproducción de una parte de las sesiones (pantallas visitadas y toques), para entender los fallos.',
                        '**Anuncios (Google AdMob):** consulta la sección [Anuncios](#ads).',
                    ],
                },
                'Puedes retirar los permisos de ubicación y notificaciones en los ajustes del dispositivo. La última posición enviada sigue guardada hasta que pidas su eliminación.',
            ],
        },
        {
            id: 'petgallery',
            title: 'The Pet Gallery',
            blocks: [
                'Fotos de perros y gatos y un área opcional para hacer seguimiento de tus mascotas. Las fotos se pueden ver sin cuenta.',
                {
                    items: [
                        '**Cuenta (opcional):** inicio de sesión con Firebase, con correo electrónico y contraseña, Google o Apple. Recibimos el identificador de la cuenta, el correo electrónico y, cuando se informa, el nombre.',
                        '**Datos de las mascotas:** nombre, especie, raza, nacimiento, peso, observaciones de salud y vacunas que registres.',
                        '**Dispositivo:** marca, modelo, sistema, identificador del dispositivo, código de notificaciones, versión de la aplicación y fecha del último acceso, guardados junto con la cuenta.',
                        '**Análisis de uso (Google Analytics para Firebase) e informes de error (Sentry):** los informes pueden contener el identificador de la instalación y, si has iniciado sesión, el nombre y el correo electrónico.',
                        '**Fotos:** el permiso sirve para guardar imágenes en tu galería. No subimos tus fotos a nuestros servidores. Las imágenes de perros y gatos vienen de servicios externos, que reciben tu dirección IP.',
                        '**Anuncios (Google AdMob):** consulta la sección [Anuncios](#ads).',
                    ],
                },
                'Puedes **eliminar la cuenta en la propia aplicación**, en la pantalla de perfil. Eso borra el inicio de sesión, los datos del dispositivo vinculados a ella y las mascotas registradas. Los informes de error y el análisis de uso ya registrados siguen los plazos de la sección [Cuánto tiempo los guardamos](#retention).',
            ],
        },
        {
            id: 'site',
            title: 'El sitio y las cookies',
            blocks: [
                '**8.1.** El sitio no tiene registro. Guarda en tu navegador la elección de tema claro u oscuro y, si la cambias, la del contador propio (punto 8.6).',
                '**8.2. Google Analytics:** mide las visitas (páginas vistas, origen de la visita, navegador y región aproximada) con cookies e identificadores.',
                '**8.3. Google AdSense:** Google y sus socios pueden usar cookies para mostrar y medir anuncios, incluso personalizados según tus visitas a este y a otros sitios. Consulta [cómo usa Google estos datos](https://policies.google.com/technologies/partner-sites?hl=es).',
                '**8.4. Google Fonts:** las letras del sitio se cargan desde los servidores de Google, que reciben tu dirección IP.',
                '**8.5. Cómo rechazarlo:** bloquea o borra las cookies en los ajustes del navegador, desactiva la personalización en [Mi centro de anuncios de Google](https://myadcenter.google.com/) o instala el [complemento que desactiva Google Analytics](https://tools.google.com/dlpage/gaoptout?hl=es). El sitio sigue funcionando.',
                '**8.6. Contador propio (Umami):** también contamos las páginas abiertas, los clics en las tiendas de aplicaciones, el sitio de origen y la campaña del enlace, el idioma, el tipo de dispositivo, sistema y navegador, el tamaño de la pantalla y la ubicación aproximada (país, estado y ciudad, obtenida de la dirección IP) en una herramienta instalada en nuestros propios servidores. No usa cookies y no guardamos la dirección IP: esta y los datos del navegador sirven para generar un código de visita, que cambia cada mes. No compartimos estos datos ni los usamos para anuncios. El conteo ocurre por defecto; si la zona horaria del navegador es de Europa, permanece desactivado hasta que lo actives. Puedes cambiarlo aquí:',
                { widget: 'usage-choice' },
            ],
        },
        {
            id: 'ads',
            title: 'Anuncios',
            blocks: [
                '**9.1.** Los anuncios ayudan a que las aplicaciones sigan siendo gratuitas. Para mostrarlos, medirlos y evitar fraudes, las redes pueden recibir la dirección IP, la ubicación aproximada deducida de ella, información del dispositivo, el identificador de publicidad (cuando está disponible) y lo que ocurrió con el anuncio, como visualizaciones y clics.',
                '**9.2.** Redes usadas: **Unity LevelPlay (ironSource) y Unity Ads** en los juegos, y **Google AdMob** en Jogo da Velha, Tabuada, DeepVoid y The Pet Gallery. También tratan estos datos según sus propias políticas, indicadas en la sección [Con quién los compartimos](#sharing).',
                '**9.3. Videos con recompensa:** en Tropijet, puedes elegir ver un video para ganar una recompensa. La entrega de la recompensa solo entra en el análisis de uso si lo has autorizado.',
                '**9.4. Niños:** en Jogo da Velha y en Tabuada, informamos a las redes de que el público es infantil, para que no personalicen los anuncios. Tropijet no muestra ningún anuncio a los menores de 13 años. En Tropijet, quien tiene de 13 a 17 años también recibe solo anuncios pedidos sin personalización. Las redes siguen recibiendo datos técnicos, como la dirección IP, para mostrar y medir el anuncio.',
                '**9.5. Tus opciones:** en iOS, el rastreo entre aplicaciones depende del permiso de Apple, que puedes cambiar en los ajustes de privacidad del dispositivo. En Android, puedes borrar el identificador de publicidad en los ajustes de privacidad. En Tropijet, usa también la opción Privacidad, en los Ajustes del juego.',
            ],
        },
        {
            id: 'purpose',
            title: 'Para qué usamos los datos y con qué base legal',
            blocks: [
                {
                    items: [
                        '**Hacer que las aplicaciones funcionen** (cuenta, inicio de sesión, progreso, logros, ranking, partidas y carreras online, mascotas registradas y compras): ejecución de un contrato (art. 7, V, de la LGPD, la Ley General de Protección de Datos de Brasil).',
                        '**Ubicación, notificaciones y demás permisos del dispositivo:** consentimiento (art. 7, I).',
                        '**Análisis de uso en los juegos:** consentimiento, dado en el propio juego y, en Jogo da Velha y Tabuada, por un adulto responsable.',
                        '**Informes de fallos de Tropijet:** consentimiento, dado en el propio juego.',
                        '**Análisis de uso en DeepVoid, en The Pet Gallery y en el sitio:** interés legítimo en entender el uso y mejorar los productos (art. 7, IX). En Europa, el contador propio del sitio depende de tu consentimiento.',
                        '**Anuncios personalizados en Tropijet:** consentimiento, dado en el propio juego por quien tiene 18 años o más.',
                        '**Demás anuncios:** interés legítimo en mantener los productos gratuitos, respetando los permisos del dispositivo y las opciones de la sección [Anuncios](#ads).',
                        '**Corregir errores, mantener la seguridad y evitar fraudes y trampas, incluso comprobar y registrar compras:** interés legítimo.',
                        '**Responder a tus solicitudes, cumplir la ley y defender derechos:** cumplimiento de una obligación legal y ejercicio regular de derechos (art. 7, II y VI).',
                    ],
                },
                'Puedes oponerte a los usos basados en el interés legítimo, como explica la sección [Tus derechos](#rights).',
            ],
        },
        {
            id: 'sharing',
            title: 'Con quién los compartimos',
            blocks: [
                '**No vendemos tus datos personales.** Compartimos lo necesario con estos servicios, según la aplicación:',
                {
                    items: [
                        '**Unity:** cuenta de jugador, inicio de sesión, progreso, ranking, carrera online, configuración remota y datos de compra de Tropijet, Unity Analytics y anuncios (LevelPlay y Unity Ads). [Política de Unity](https://unity.com/legal/privacy-policy) y [política para jugadores](https://unity.com/legal/game-player-and-app-user-privacy-policy).',
                        '**Google:** Firebase (análisis de uso, informes de fallos de Tropijet, notificaciones, inicio de sesión y base de datos de The Pet Gallery), Play Games (inicio de sesión y logros de Tropijet), AdMob, AdSense, Google Analytics, mapas y fuentes. [Política de Google](https://policies.google.com/privacy?hl=es).',
                        '**Photon (Exit Games):** partidas online de Jogo da Velha. [Política de Photon](https://www.photonengine.com/terms/privacyandcookiepolicy).',
                        '**App Store, Google Play y Microsoft Store:** distribución de las aplicaciones, compras y, en Tropijet, confirmación de las compras y Game Center (inicio de sesión y logros). Apple y Google también se encargan del inicio de sesión y de las notificaciones, cuando se usan.',
                        '**Sentry:** informes de error de DeepVoid y de The Pet Gallery. [Política de Sentry](https://sentry.io/privacy/).',
                        '**Proveedores de alojamiento** del sitio y de nuestros servidores.',
                    ],
                },
                'También podemos compartir datos con **autoridades públicas**, cuando la ley o una orden judicial lo exija, para **defender derechos**, o en una **venta o transferencia** de una aplicación, manteniendo las garantías de esta Política.',
                'El nombre de jugador y la puntuación del ranking son **públicos** dentro del juego. En la carrera online de Tropijet, quien corre contigo también ve el aspecto y la posición de tu jet ski.',
            ],
        },
        {
            id: 'international',
            title: 'Transferencia internacional',
            blocks: [
                'Varios de estos servicios guardan datos fuera de Brasil, principalmente en Estados Unidos y en la Unión Europea. Estas transferencias siguen el art. 33 de la LGPD y se apoyan en las cláusulas contractuales y garantías de protección de datos que ellos ofrecen.',
            ],
        },
        {
            id: 'retention',
            title: 'Cuánto tiempo los guardamos',
            blocks: [
                {
                    items: [
                        '**Cuenta y mascotas de The Pet Gallery:** hasta que elimines la cuenta.',
                        '**Cuenta y progreso de Tropijet:** hasta que elimines la cuenta en el juego o pidas su eliminación.',
                        '**Registro de las compras de Tropijet:** mientras sea necesario para entregar y restaurar las compras, evitar fraudes y cumplir la ley, incluso después de eliminar la cuenta.',
                        '**Datos de la sesión enviados por la herramienta de compras de Unity:** Unity guarda los registros del servicio durante 30 días y los datos de las transacciones el tiempo necesario para operar el servicio.',
                        '**Cuenta anónima, nombre y puntuación en los rankings:** mientras el ranking exista o hasta que pidas su eliminación.',
                        '**Registro del dispositivo y última posición en DeepVoid:** mientras el servicio de avisos exista o hasta que pidas su eliminación.',
                        '**Informes de fallos de Tropijet:** Google los guarda durante 90 días y después empieza a borrarlos.',
                        '**Análisis de uso, anuncios e informes de error:** durante los plazos de cada servicio indicado en la sección [Con quién los compartimos](#sharing).',
                        '**Contador propio del sitio (punto 8.6):** el tiempo necesario para medir el uso, en nuestros servidores.',
                        '**Mensajes de contacto:** durante el tiempo necesario para atender la solicitud y demostrar que se atendió.',
                        '**Datos que la ley obliga a guardar:** durante el plazo legal.',
                    ],
                },
                'Desinstalar una aplicación borra lo que está en el dispositivo, pero no lo que ya se envió. Para eso, pide la eliminación.',
            ],
        },
        {
            id: 'children',
            title: 'Niños y adolescentes',
            blocks: [
                '**14.1.** Jogo da Velha y Tabuada se tratan como dirigidos a niños. Tropijet puede ser jugado por personas de todas las edades y pregunta el año de nacimiento para proteger a los menores de 13 años y no personalizar anuncios para menores de 18.',
                '**14.2.** En estos casos, **no pedimos** nombre completo, correo electrónico, teléfono, fotos, contactos ni ubicación precisa, y **no activamos** el análisis de uso sin la autorización de un adulto (en Tropijet, ni siquiera se ofrece a menores de 13 años).',
                '**14.3.** Lo que aún se trata es lo necesario para que el juego funcione: la cuenta anónima o de jugador, la puntuación, el nombre en el ranking, los datos de las partidas y carreras online y los datos técnicos para mostrar anuncios no personalizados. En Tropijet, también el progreso, los logros y los datos de la sesión enviados por la herramienta de compras de Unity.',
                '**14.4. A los responsables:** en Jogo da Velha y Tabuada, el apodo escrito es visible para otros jugadores. Orienta al niño para que no use su nombre, escuela, edad u otro dato que lo identifique. En Tropijet, los menores de 13 años pueden usar la carrera online, siempre con el nombre automático y sin chat, y no pueden iniciar sesión en una cuenta ni comprar con dinero en el juego.',
                `**14.5.** The Pet Gallery y DeepVoid no están dirigidos a niños. Si un niño ha enviado datos personales sin autorización, avísanos en ${CONTACT} y los borraremos.`,
                '**14.6.** Los padres y responsables pueden pedir acceso a los datos del niño o su eliminación, o retirar una autorización, en cualquier momento.',
            ],
        },
        {
            id: 'security',
            title: 'Seguridad',
            blocks: [
                'Adoptamos medidas técnicas y administrativas para proteger los datos, como conexiones cifradas y acceso restringido. Ningún sistema es totalmente seguro. Si hay un incidente con riesgo o daño relevante, avisaremos a las personas afectadas y a la Autoridad Nacional de Protección de Datos de Brasil (ANPD), como exige el art. 48 de la LGPD.',
            ],
        },
        {
            id: 'rights',
            title: 'Tus derechos',
            blocks: [
                '**16.1.** Según la LGPD (art. 18), puedes pedir:',
                {
                    items: [
                        'confirmación de que tratamos tus datos y acceso a ellos;',
                        'corrección de datos incompletos, inexactos o desactualizados;',
                        'anonimización, bloqueo o eliminación de datos innecesarios, excesivos o tratados en contra de la ley;',
                        'portabilidad de los datos;',
                        'eliminación de los datos tratados con tu consentimiento;',
                        'información sobre con quién compartimos los datos;',
                        'información sobre la posibilidad de no dar el consentimiento y sus consecuencias;',
                        'revocación del consentimiento;',
                        'oposición a un tratamiento basado en el interés legítimo, cuando se incumpla la ley.',
                    ],
                },
                `**16.2. Cómo pedirlo:** escribe a ${CONTACT} e indica de qué aplicación se trata. Como la mayoría no tiene registro, incluye también lo que ayude a encontrar tus datos, como el nombre que aparece en el ranking. Podemos pedir una confirmación de que los datos son tuyos.`,
                '**16.3.** Respondemos en un plazo de hasta 15 días. Algunos datos pueden conservarse cuando la ley lo exija o lo permita.',
                '**16.4.** También puedes reclamar ante la [ANPD](https://www.gov.br/anpd). Si vives en otro país, puedes tener otros derechos según la ley local y ejercerlos por el mismo canal.',
            ],
        },
        {
            id: 'changes',
            title: 'Cambios en esta Política',
            blocks: [
                'Podemos actualizar esta Política, por ejemplo cuando una aplicación tenga una función nueva. La versión vigente está siempre en esta página, con la fecha al principio. Los cambios importantes se avisarán en el sitio o en las aplicaciones.',
            ],
        },
        {
            id: 'law',
            title: 'Ley aplicable y contacto',
            blocks: [
                '**18.1.** Esta Política sigue las leyes de Brasil, en especial la Ley n.º 13.709/2018 (LGPD) y la Ley n.º 12.965/2014 (Marco Civil de Internet). Son competentes los tribunales de Macaé, Estado de Río de Janeiro, Brasil, sin perjuicio del derecho del consumidor a presentar una acción en los tribunales de su domicilio.',
                `**18.2.** Contacto y delegado de protección de datos (${LEGAL.dpo}): ${CONTACT}.`,
                `${LEGAL.company} · CNPJ ${LEGAL.document} · ${LEGAL.address}, Brasil`,
            ],
        },
    ],
};
