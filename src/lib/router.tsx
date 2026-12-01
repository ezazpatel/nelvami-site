// Replaces wouter: each Astro page is its own HTML file, so links are plain <a> tags
// and the current path is passed in by the page that renders the app.
import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';

const PathCtx = createContext<string>('/');

export function PathProvider({ path, children }: { path: string; children: ReactNode }) {
  return <PathCtx.Provider value={path}>{children}</PathCtx.Provider>;
}

export function useLocation(): [string, (to: string) => void] {
  const path = useContext(PathCtx);
  return [path, (to: string) => { window.location.href = to; }];
}

export function Link({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode }) {
  return <a href={href} {...rest}>{children}</a>;
}
