import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface ParsedRoute {
  base: string;
  param?: string;
  full: string;
}

function parseHash(raw: string): ParsedRoute {
  const cleaned = raw.replace(/^#/, '') || '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length === 0) return { base: '/', full: '/' };
  return {
    base: `/${parts[0]}`,
    param: parts[1] ? decodeURIComponent(parts[1]) : undefined,
    full: parts[1] ? `/${parts[0]}/${parts[1]}` : `/${parts[0]}`,
  };
}

interface RouterValue {
  route: ParsedRoute;
  navigate: (to: string) => void;
  axiomOpen: boolean;
  setAxiomOpen: (open: boolean) => void;
  axiomInitialPrompt: string | null;
  openAxiom: (initialPrompt?: string) => void;
  clearAxiomPrompt: () => void;
}

const RouterContext = createContext<RouterValue | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash(window.location.hash));
  const [axiomOpen, setAxiomOpen] = useState(false);
  const [axiomInitialPrompt, setAxiomInitialPrompt] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = to.startsWith('#') ? to.slice(1) : to;
    const normalized = next.startsWith('/') ? next : `/${next}`;
    window.location.hash = normalized;
    setRoute(parseHash(normalized));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAxiom = useCallback((initialPrompt?: string) => {
    if (initialPrompt) setAxiomInitialPrompt(initialPrompt);
    setAxiomOpen(true);
  }, []);

  const clearAxiomPrompt = useCallback(() => setAxiomInitialPrompt(null), []);

  const value = useMemo(
    () => ({ route, navigate, axiomOpen, setAxiomOpen, axiomInitialPrompt, openAxiom, clearAxiomPrompt }),
    [route, navigate, axiomOpen, axiomInitialPrompt, openAxiom, clearAxiomPrompt],
  );
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
