import { useEffect, useState } from 'react';

/** Hash routes (#/work/hr) work on GitHub Pages without server rewrites. */
export type Route = { page: 'home' } | { page: 'work' } | { page: 'project'; id: string } | { page: 'about' };

function parse(hash: string): Route {
  const [page, id] = hash.replace(/^#\/?/, '').split('/');
  if (page === 'work' && id) return { page: 'project', id };
  if (page === 'work') return { page: 'work' };
  if (page === 'about') return { page: 'about' };
  return { page: 'home' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const change = () => {
      setRoute(parse(location.hash));
      scrollTo({ top: 0 });
    };
    // A link to the page already open fires no hashchange, so it would do nothing: scroll to the top instead.
    const same = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#/"]');
      if (!link || link.getAttribute('href') !== (location.hash || '#/')) return;
      e.preventDefault();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };
    addEventListener('hashchange', change);
    document.addEventListener('click', same);
    return () => {
      removeEventListener('hashchange', change);
      document.removeEventListener('click', same);
    };
  }, []);
  return route;
}

export const href = { home: '#/', work: '#/work', about: '#/about', project: (id: string) => `#/work/${id}` };
