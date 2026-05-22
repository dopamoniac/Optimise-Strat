'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useLocation, Router as WouterRouter } from 'wouter';

// Router types
interface RouterContextType {
  currentPath: string;
  navigate: (path: string) => void;
  goBack: () => void;
  isNavigating: boolean;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '',
  navigate: () => {},
  goBack: () => {},
  isNavigating: false,
});

export const useRouter = () => useContext(RouterContext);

function RouterContextProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();

  const navigate = (path: string) => {
    if (path === '' || path === '/') {
      setLocation('/');
    } else {
      setLocation(path.startsWith('/') ? path : '/' + path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => window.history.back();

  // Expose currentPath without leading slash for full backward-compat with all consumers
  const currentPath = location === '/' ? '' : location.slice(1);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, goBack, isNavigating: false }}>
      {children}
    </RouterContext.Provider>
  );
}

export function RouterProvider({ children }: { children: ReactNode }) {
  // Strip trailing slash from Vite's BASE_URL so wouter base matching works correctly
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
  return (
    <WouterRouter base={base}>
      <RouterContextProvider>
        {children}
      </RouterContextProvider>
    </WouterRouter>
  );
}

// Path matching helpers
export function matchPath(pattern: string, path: string): boolean {
  const patternParts = pattern.split('/');
  const pathParts = path.split('/');

  if (patternParts.length !== pathParts.length) return false;

  return patternParts.every((part, i) => {
    if (part.startsWith(':')) return true;
    return part === pathParts[i];
  });
}

export function getPathParam(pattern: string, path: string, param: string): string | null {
  const patternParts = pattern.split('/');
  const pathParts = path.split('/');

  if (patternParts.length !== pathParts.length) return null;

  const paramIndex = patternParts.findIndex(p => p === `:${param}`);
  if (paramIndex === -1) return null;

  return pathParts[paramIndex] || null;
}
