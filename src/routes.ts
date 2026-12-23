import { type RouteConfig, route, index } from '@react-router/dev/routes';

export default [
    index('Pages/Home/index.tsx'),
    route('app/:app_id', 'Pages/App/index.tsx'),
    route('privacy', 'Pages/Privacy/index.tsx'),
    route('en/privacy', 'Pages/Privacy/index.tsx', { id: 'privacy-en' }),
    route('es/privacy', 'Pages/Privacy/index.tsx', { id: 'privacy-es' }),
    route('tropijet/support', 'Pages/Support/index.tsx'),
    route('en/tropijet/support', 'Pages/Support/index.tsx', {
        id: 'support-en',
    }),
    route('es/tropijet/support', 'Pages/Support/index.tsx', {
        id: 'support-es',
    }),
    route('terms', 'Pages/Terms/index.tsx'),
    route('direct/:appId', 'Pages/DirectLink/index.tsx'),
    route('*', 'Pages/Errors/404/index.tsx'),
] satisfies RouteConfig;
