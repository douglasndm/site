import { LEGAL, LegalDocument } from '../../Data/legal';

const CONTACT = `[${LEGAL.contactEmail}](mailto:${LEGAL.contactEmail})`;

/** Tradução de content.ts: mudou lá, mude aqui e em content.es.ts. */
export const PRIVACY_EN: LegalDocument = {
    title: 'Privacy Policy',
    intro:
        'What the douglasndm.dev website and the apps and games it publishes collect, why, who we share it with, how long we keep it and how you can exercise your rights.',
    summary: [
        'Each app collects different things. The section [What each app collects](#apps) explains how to read the list, app by app.',
        'We do not sell your personal data.',
        'The free apps show ads. The ad networks (Unity and Google) receive device data to display and measure them.',
        'Our games have rankings: your player name and score are visible to other players. Do not use your real name.',
        'In the games, usage analytics is only turned on with permission. In Tropijet, it always stays off for children under 13.',
        `You can ask to access, correct or delete your data by writing to ${CONTACT}.`,
    ],
    sections: [
        {
            id: 'controller',
            title: 'Who is responsible for your data',
            blocks: [
                `**1.1.** The controller of the personal data is **${LEGAL.company}**, registered in Brazil under CNPJ (company tax ID) No. **${LEGAL.document}**, located at ${LEGAL.address}, Brazil (“douglasndm”, “we”).`,
                `**1.2.** Data Protection Officer (DPO): ${LEGAL.dpo}, at ${CONTACT}.`,
                '**1.3.** This Policy applies to the douglasndm.dev website and to these apps: [Tropijet](#tropijet), [Jogo da Velha Multiplayer](#tictactoe) (tic-tac-toe), [Tabuada](#tabuada) (times tables), [DeepVoid](#deepvoid) and [The Pet Gallery](#petgallery). It complements the [Terms of Use](/terms) (in Portuguese).',
                '**1.4.** Some products have their own policy, which applies instead of this one: [Controle de Validade](https://controledevalidades.com/politica-de-privacidade/), [Playtrax](https://playtrax.app/privacy) and [Vod2Clips](https://vod2clips.live/privacy).',
            ],
        },
        {
            id: 'apps',
            title: 'What each app collects',
            blocks: [
                'The next sections list the data of each app. In addition, every service accessed over the internet receives your **IP address** and technical information about the device, such as model, system, language and app version.',
                'Data kept **only on your device** (such as volume, in-game coins and preferences) is not sent to us. It is generally removed when you uninstall the app or clear its data, except for backups made by the device’s own system.',
            ],
        },
        {
            id: 'tropijet',
            title: 'Tropijet',
            blocks: [
                'A jet ski racing game. It does not ask for registration, email or password.',
                {
                    items: [
                        '**Year of birth:** asked the first time you open the game, so that children are treated differently. It stays only on your device.',
                        '**Anonymous account (Unity):** when you open the game, a player identifier is created, without your real name, email or phone number.',
                        '**Ranking (Unity):** your score and player name are visible to everyone. The name is generated automatically; players aged 13 or over can change it in the settings.',
                        '**Online race (Unity), optional:** when you race with someone, they see your player name, the look of your jet ski and rider, your position on the course and your score. Unity’s servers connect the devices and receive the IP address and the anonymous account. There is no text or voice chat. The score also counts for the ranking; we do not store the positions or who you raced with.',
                        '**Remote settings (Unity):** the game checks Unity’s service to know which features are turned on, sending the anonymous account, the game version and technical data about the device.',
                        '**Usage analytics (Unity Analytics and Google Analytics for Firebase), only with your permission:** race results (points, coins, duration and how the race ended), items obtained in the in-game shop, rewarded videos watched and revenue from the ads shown, along with an installation identifier and device data.',
                        '**Ads (Unity LevelPlay and Unity Ads):** see the [Ads](#ads) section.',
                    ],
                },
                '**If you do not give permission**, the game works normally: usage analytics stays off and ads are requested without personalization. You can change your mind in the game’s Settings, under **Privacy**.',
                '**From 13 to 17 years old**, the permission covers usage analytics only: ads are always requested without personalization. Personalized ads require being 18 or over and giving permission.',
                '**Children under 13** do not see this request: usage analytics always stays off, there are no ads on Android, ads on iPhone are marked as directed to children, and the name shown in the ranking and in online races is the automatic one.',
            ],
        },
        {
            id: 'tictactoe',
            title: 'Jogo da Velha Multiplayer',
            blocks: [
                'A tic-tac-toe game for the whole family, which we treat as directed to children. It does not ask for registration.',
                {
                    items: [
                        '**Nickname:** stays on the device and is sent when you play online (your opponent sees it) or use the ranking (everyone sees it).',
                        '**Online matches (Photon):** nickname, room, moves and IP address, to connect the players.',
                        '**Ranking (Unity):** anonymous account created when the ranking is used, nickname and number of online wins.',
                        '**Usage analytics (Unity Analytics and Google Analytics for Firebase):** off until an adult gives permission, after passing a parental check.',
                        '**Ads (Unity LevelPlay, Unity Ads and Google AdMob):** marked as directed to children.',
                    ],
                },
            ],
        },
        {
            id: 'tabuada',
            title: 'Tabuada',
            blocks: [
                'An educational times tables app, which we treat as directed to children. It does not ask for registration.',
                {
                    items: [
                        '**Ranking (Unity):** anonymous account created when the ranking is used, nickname and score, which are visible to everyone.',
                        '**Purchase to remove ads:** made through the device’s app store. We only receive confirmation of the purchase, never the card details.',
                        '**Usage analytics (Unity Analytics and Google Analytics for Firebase):** off until an adult gives permission, after passing a parental check.',
                        '**Ads (Unity LevelPlay, Unity Ads and Google AdMob):** marked as directed to children.',
                    ],
                },
            ],
        },
        {
            id: 'deepvoid',
            title: 'DeepVoid',
            blocks: [
                'A space science guide, with alerts for when the International Space Station (ISS) passes near you. It does not ask for registration.',
                {
                    items: [
                        '**Location (optional):** with your permission, we send the device’s latitude and longitude to our server while you use the app, usually at most once an hour. We keep only the most recent position, to alert you when the ISS is near. The app does not ask for background location.',
                        '**Device record:** installation identifier, Firebase notification token, language, system and date of last access. Notifications only appear with your permission.',
                        '**Maps:** the device’s map service (Google or Apple) receives the data needed to show the map.',
                        '**Usage analytics (Google Analytics for Firebase), performance and error reports (Sentry):** includes the replay of some sessions (screens visited and taps), to understand failures.',
                        '**Ads (Google AdMob):** see the [Ads](#ads) section.',
                    ],
                },
                'You can withdraw the location and notification permissions in the device settings. The last position sent remains stored until you ask for its deletion.',
            ],
        },
        {
            id: 'petgallery',
            title: 'The Pet Gallery',
            blocks: [
                'Photos of dogs and cats and an optional area to keep track of your pets. The photos can be viewed without an account.',
                {
                    items: [
                        '**Account (optional):** sign-in through Firebase, with email and password, Google or Apple. We receive the account identifier, the email and, when provided, the name.',
                        '**Pet data:** name, species, breed, birth date, weight, health notes and vaccines that you enter.',
                        '**Device:** brand, model, system, device identifier, notification token, app version and date of last access, stored with the account.',
                        '**Usage analytics (Google Analytics for Firebase) and error reports (Sentry):** the reports may contain the installation identifier and, if you are signed in, your name and email.',
                        '**Photos:** the permission is used to save images to your gallery. We do not upload your photos to our servers. The dog and cat images come from external services, which receive your IP address.',
                        '**Ads (Google AdMob):** see the [Ads](#ads) section.',
                    ],
                },
                'You can **delete your account in the app itself**, on the profile screen. This deletes the sign-in, the device data linked to it and the registered pets. Error reports and usage analytics already recorded follow the periods in the section [How long we keep it](#retention).',
            ],
        },
        {
            id: 'site',
            title: 'The website and cookies',
            blocks: [
                '**8.1.** The website has no registration. It stores your choice of light or dark theme in your browser.',
                '**8.2. Google Analytics:** measures visits (pages viewed, source of the visit, browser and approximate region) with cookies and identifiers.',
                '**8.3. Google AdSense:** Google and its partners may use cookies to display and measure ads, including personalized ads based on your visits to this and other websites. See [how Google uses this data](https://policies.google.com/technologies/partner-sites?hl=en).',
                '**8.4. Google Fonts:** the website’s fonts are loaded from Google’s servers, which receive your IP address.',
                '**8.5. How to refuse:** block or delete cookies in your browser settings, turn off personalization in [Google’s My Ad Center](https://myadcenter.google.com/) or install the [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout?hl=en). The website keeps working.',
            ],
        },
        {
            id: 'ads',
            title: 'Ads',
            blocks: [
                '**9.1.** Ads help keep the apps free. To display and measure them and to prevent fraud, the networks may receive the IP address, the approximate location derived from it, device information, the advertising identifier (when available) and what happened with the ad, such as views and clicks.',
                '**9.2.** Networks used: **Unity LevelPlay (ironSource) and Unity Ads** in the games, and **Google AdMob** in Jogo da Velha, Tabuada, DeepVoid and The Pet Gallery. They also process this data under their own policies, listed in the section [Who we share it with](#sharing).',
                '**9.3. Rewarded videos:** in Tropijet, you can choose to watch a video to earn a reward. The reward is only included in usage analytics if you have given permission for it.',
                '**9.4. Children:** in Jogo da Velha, Tabuada and Tropijet (for children under 13), we tell the networks that the audience is children, so that they do not personalize the ads. On Android, Tropijet shows no ads at all to children under 13. In Tropijet, players aged 13 to 17 also only receive ads requested without personalization. The networks still receive technical data, such as the IP address, to display and measure the ad.',
                '**9.5. Your choices:** on iOS, tracking across apps depends on Apple’s permission, which you can change in the device’s privacy settings. On Android, you can delete the advertising identifier in the privacy settings. In Tropijet, also use the Privacy option in the game’s Settings.',
            ],
        },
        {
            id: 'purpose',
            title: 'What we use the data for and on what legal basis',
            blocks: [
                {
                    items: [
                        '**Making the apps work** (account, ranking, online matches and races, registered pets and purchases): performance of a contract (art. 7, V, of the LGPD, Brazil’s General Data Protection Law).',
                        '**Location, notifications and other device permissions:** consent (art. 7, I).',
                        '**Usage analytics in the games:** consent, given in the game itself and, in Jogo da Velha and Tabuada, by a responsible adult.',
                        '**Usage analytics in DeepVoid, The Pet Gallery and the website:** legitimate interest in understanding usage and improving the products (art. 7, IX).',
                        '**Personalized ads in Tropijet:** consent, given in the game itself by players aged 18 or over.',
                        '**Other ads:** legitimate interest in keeping the products free, respecting the device permissions and the choices in the [Ads](#ads) section.',
                        '**Fixing errors, maintaining security and preventing fraud and cheating:** legitimate interest.',
                        '**Responding to your requests, complying with the law and defending rights:** compliance with a legal obligation and regular exercise of rights (art. 7, II and VI).',
                    ],
                },
                'You can object to uses based on legitimate interest, as explained in the section [Your rights](#rights).',
            ],
        },
        {
            id: 'sharing',
            title: 'Who we share it with',
            blocks: [
                '**We do not sell your personal data.** We share what is necessary with these services, depending on the app:',
                {
                    items: [
                        '**Unity:** Tropijet’s anonymous account, ranking, online race and remote settings, Unity Analytics and ads (LevelPlay and Unity Ads). [Unity’s policy](https://unity.com/legal/privacy-policy) and [policy for players](https://unity.com/legal/game-player-and-app-user-privacy-policy).',
                        '**Google:** Firebase (usage analytics, notifications, sign-in and database of The Pet Gallery), AdMob, AdSense, Google Analytics, maps and fonts. [Google’s policy](https://policies.google.com/privacy?hl=en).',
                        '**Photon (Exit Games):** online matches in Jogo da Velha. [Photon’s policy](https://www.photonengine.com/terms/privacyandcookiepolicy).',
                        '**App Store, Google Play and Microsoft Store:** app distribution and purchases. Apple and Google also handle sign-in and notifications, when used.',
                        '**Sentry:** error reports for DeepVoid and The Pet Gallery. [Sentry’s policy](https://sentry.io/privacy/).',
                        '**Hosting providers** of the website and of our servers.',
                    ],
                },
                'We may also share data with **public authorities**, when required by law or a court order, to **defend rights**, or in a **sale or transfer** of an app, keeping the safeguards of this Policy.',
                'The player name and score in the ranking are **public** within the game. In Tropijet’s online race, whoever races with you also sees the look and position of your jet ski.',
            ],
        },
        {
            id: 'international',
            title: 'International transfer',
            blocks: [
                'Several of these services store data outside Brazil, mainly in the United States and the European Union. These transfers follow art. 33 of the LGPD and rely on the contractual clauses and data protection safeguards they offer.',
            ],
        },
        {
            id: 'retention',
            title: 'How long we keep it',
            blocks: [
                {
                    items: [
                        '**Account and pets in The Pet Gallery:** until you delete the account.',
                        '**Anonymous account, name and score in the rankings:** for as long as the ranking exists or until you ask for deletion.',
                        '**Device record and last position in DeepVoid:** for as long as the alert service exists or until you ask for deletion.',
                        '**Usage analytics, ads and error reports:** for the periods of each service listed in the section [Who we share it with](#sharing).',
                        '**Contact messages:** for the time needed to handle the request and show that it was handled.',
                        '**Data that the law requires us to keep:** for the legal period.',
                    ],
                },
                'Uninstalling an app deletes what is on the device, but not what has already been sent. For that, ask for deletion.',
            ],
        },
        {
            id: 'children',
            title: 'Children and teenagers',
            blocks: [
                '**14.1.** Jogo da Velha and Tabuada are treated as directed to children. Tropijet can be played by all ages and asks for the year of birth to protect children under 13 and to avoid personalizing ads for anyone under 18.',
                '**14.2.** In these cases, **we do not ask for** full name, email, phone number, photos, contacts or precise location, and **we do not turn on** usage analytics without an adult’s permission (in Tropijet, it is not even offered to children under 13).',
                '**14.3.** What is still processed is what the game needs to work: the anonymous account, the score, the name in the ranking, the data of online matches and races and the technical data to display non-personalized ads.',
                '**14.4. To parents and guardians:** in Jogo da Velha and Tabuada, the nickname typed in is visible to other players. Advise the child not to use their name, school, age or other identifying information. In Tropijet, children under 13 can use the online race, always with the automatic name and without chat.',
                `**14.5.** The Pet Gallery and DeepVoid are not directed to children. If a child has sent personal data without permission, tell us at ${CONTACT} and we will delete it.`,
                '**14.6.** Parents and guardians can ask to access or delete the child’s data, or withdraw a permission, at any time.',
            ],
        },
        {
            id: 'security',
            title: 'Security',
            blocks: [
                'We adopt technical and administrative measures to protect the data, such as encrypted connections and restricted access. No system is completely secure. If there is an incident with relevant risk or harm, we will notify the people affected and Brazil’s National Data Protection Authority (ANPD), as required by art. 48 of the LGPD.',
            ],
        },
        {
            id: 'rights',
            title: 'Your rights',
            blocks: [
                '**16.1.** Under the LGPD (art. 18), you can ask for:',
                {
                    items: [
                        'confirmation that we process your data and access to it;',
                        'correction of incomplete, inaccurate or outdated data;',
                        'anonymization, blocking or deletion of data that is unnecessary, excessive or processed in breach of the law;',
                        'data portability;',
                        'deletion of data processed with your consent;',
                        'information about who we share the data with;',
                        'information about the possibility of not giving consent and the consequences of that;',
                        'withdrawal of consent;',
                        'objection to processing based on legitimate interest, when the law is not complied with.',
                    ],
                },
                `**16.2. How to ask:** write to ${CONTACT} and say which app it is about. As most of them have no registration, also tell us anything that helps find your data, such as the name shown in the ranking. We may ask for confirmation that the data is yours.`,
                '**16.3.** We reply within 15 days. Some data may be kept when the law requires or allows it.',
                '**16.4.** You can also complain to the [ANPD](https://www.gov.br/anpd). If you live in another country, you may have other rights under local law and exercise them through the same channel.',
            ],
        },
        {
            id: 'changes',
            title: 'Changes to this Policy',
            blocks: [
                'We may update this Policy, for example when an app gains a new feature. The version in force is always on this page, with the date at the top. Important changes will be announced on the website or in the apps.',
            ],
        },
        {
            id: 'law',
            title: 'Applicable law and contact',
            blocks: [
                '**18.1.** This Policy follows the laws of Brazil, in particular Law No. 13,709/2018 (LGPD) and Law No. 12,965/2014 (Brazilian Civil Rights Framework for the Internet). The courts of Macaé, State of Rio de Janeiro, Brazil, have jurisdiction, without prejudice to the consumer’s right to bring an action in the courts of their own place of residence.',
                `**18.2.** Contact and data protection officer (${LEGAL.dpo}): ${CONTACT}.`,
                `${LEGAL.company} · CNPJ ${LEGAL.document} · ${LEGAL.address}, Brazil`,
            ],
        },
    ],
};
