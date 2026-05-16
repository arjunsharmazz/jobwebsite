import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Resets window scroll position on client-side navigation. */
export function ScrollToTopRoute() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
