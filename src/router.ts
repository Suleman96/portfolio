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
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  return route;
}

export const href = { home: '#/', work: '#/work', about: '#/about', project: (id: string) => `#/work/${id}` };
