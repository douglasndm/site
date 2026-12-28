import React from 'react';
import { Links, Meta, Scripts, useLocation } from 'react-router';
import { Outlet } from 'react-router';
import { StyleSheetManager, ThemeProvider } from 'styled-components';

import GlobalStyles from './Styles/Global';
import { ThemeModeProvider, useThemeMode } from './Contexts/ThemeContext';
import { themes } from './Styles/theme';
import { languageOf } from './Data/languages';

import ScrollToTop from './Components/ScrollToTop';
import UsageTracker from './Components/UsageTracker';

export const Layout: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => (
    <html lang={languageOf(useLocation().pathname)}>
        <head>
            <meta charSet="utf-8" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <meta name="theme-color" content="#8c53ff" />
            <meta name="author" content="Douglas Nunes de Mattos" />

            <link
                rel="apple-touch-icon"
                sizes="180x180"
                href="/Assets/Images/Favicon/apple-touch-icon.png"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="32x32"
                href="/Assets/Images/Favicon/favicon-32x32.png"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="16x16"
                href="/Assets/Images/Favicon/favicon-16x16.png"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="192x192"
                href="/Assets/Images/Favicon/android-icon-192x192.png"
            />
            <link rel="manifest" href="/manifest.json" />
            <meta name="msapplication-TileColor" content="#8c53ff" />

            <script
                data-ad-client="ca-pub-3394292244951932"
                async
                src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
            />
            <script
                async
                src="https://www.googletagmanager.com/gtag/js?id=G-DLBG6Q2LLY"
            />
            <script
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{
                    __html: `window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-DLBG6Q2LLY');`,
                }}
            />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
                rel="preconnect"
                href="https://fonts.gstatic.com"
                crossOrigin="anonymous"
            />
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
            />
            <Meta />
            <Links />
        </head>
        <body>
            {children}
            <Scripts />
        </body>
    </html>
);

const AppContent: React.FC = () => {
    const { themeMode } = useThemeMode();

    return (
        <ThemeProvider theme={themes[themeMode]}>
            <GlobalStyles />
            <ScrollToTop />
            <UsageTracker />
            <Outlet />
        </ThemeProvider>
    );
};

// Props de estilo que não devem chegar ao DOM
const STYLE_ONLY_PROPS = ['accentColor', 'variant', 'logoIsWhite'];

const Root: React.FC = () => (
    <StyleSheetManager
        shouldForwardProp={(prop, target) =>
            typeof target !== 'string' || !STYLE_ONLY_PROPS.includes(prop)
        }
    >
        <ThemeModeProvider>
            <AppContent />
        </ThemeModeProvider>
    </StyleSheetManager>
);

export default Root;

// Mostrado apenas na geração do __spa-fallback.html
export const HydrateFallback: React.FC = () => null;
