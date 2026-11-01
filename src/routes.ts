import { type RouteConfig, route, index } from '@react-router/dev/routes';

export default [
    index('Pages/Home/index.tsx'),
    route('app/:app_id', 'Pages/App/index.tsx'),
    route('privacy', 'Pages/Privacy/index.tsx'),
    route('terms', 'Pages/Terms/index.tsx'),
    route(
        'terms/expiry-tracker',
        'Pages/Terms/Applications/Mobile/ExpiryTracker/index.tsx'
    ),
    route('direct/:appId', 'Pages/DirectLink/index.tsx'),
    route('*', 'Pages/Errors/404/index.tsx'),
] satisfies RouteConfig;
