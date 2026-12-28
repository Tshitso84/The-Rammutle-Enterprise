import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Rammutle Enterprise | Building, Painting & Remodeling',
  '/services': 'Services | Rammutle Enterprise',
  '/projects': 'Projects | Rammutle Enterprise',
  '/team': 'Our Team | Rammutle Enterprise',
  '/contact': 'Contact & Quote Request | Rammutle Enterprise'
};

export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || 'Rammutle Enterprise';

    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}
