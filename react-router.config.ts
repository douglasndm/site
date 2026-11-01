import type { Config } from '@react-router/dev/config';

import apps from './src/Data/Applications.json';

export default {
    appDirectory: 'src',
    // Site estático: gera o HTML de cada rota no build (SSG).
    ssr: false,
    async prerender() {
        return [
            '/',
            ...apps.map((app) => `/app/${app.friendlyPackageName || app.id}`),
            '/privacy',
            '/terms',
            '/terms/expiry-tracker',
        ];
    },
} satisfies Config;
