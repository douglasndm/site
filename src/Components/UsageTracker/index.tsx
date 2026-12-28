import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

import { trackPageView } from '../../Utils/usage';

/** Conta cada página aberta (Utils/usage.ts). */
const UsageTracker: React.FC = () => {
    const { pathname } = useLocation();
    const lastPathname = useRef<string | null>(null);

    useEffect(() => {
        if (lastPathname.current === pathname) return;
        trackPageView(lastPathname.current === null);
        lastPathname.current = pathname;
    }, [pathname]);

    return null;
};

export default UsageTracker;
