import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import { isAndroid, isIOS, isWindows } from 'react-device-detect';

import apps from '../../Data/Applications.json';
import SEO from '../../Components/SEO';
import { trackEvent } from '../../Utils/usage';

type App = typeof apps[number];

/** Loja do aparelho, ou a página do app no site quando não há uma para ele. */
function destinationOf(app: App): { store: string; href: string } {
    if (isAndroid && app.GooglePlay)
        return { store: 'google_play', href: app.GooglePlay };
    if (isIOS && app.AppStore)
        return { store: 'app_store', href: app.AppStore };
    if (isWindows && app.MSStoreID)
        return { store: 'microsoft_store', href: app.MSStoreID };
    return { store: 'app_page', href: `https://douglasndm.dev/app/${app.id}` };
}

const DirectLink: React.FC = () => {
    const { appId } = useParams<{ appId: string }>();

    useEffect(() => {
        const app = apps.find(({ id }) => id === appId);

        if (!app) {
            window.location.href = 'https://douglasndm.dev';
            return;
        }

        const { store, href } = destinationOf(app);
        trackEvent('direct_link_opened', {
            store,
            app: app.friendlyPackageName,
        });
        window.location.href = href;
    }, [appId]);

    return (
        <>
            <SEO title="Redirecionando..." noIndex />
            <h1>redirecting...</h1>
        </>
    );
};

export default DirectLink;
