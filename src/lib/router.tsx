'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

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

export function RouterProvider({ children }: { children: ReactNode }) {
  const [currentPath, setCurrentPath] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || '';
      setIsNavigating(true);
      setTimeout(() => setIsNavigating(false), 300);
      setCurrentPath(hash);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    window.location.hash = path;
  }, []);

  const goBack = useCallback(() => {
    window.history.back();
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, goBack, isNavigating }}>
      {children}
    </RouterContext.Provider>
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
