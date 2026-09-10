'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PASSES } from '../lib/content';

const KEY = 'render-passes:visited';
const Ctx = createContext(null);

/**
 * The one piece of game state: which passes you've actually opened.
 * Visiting a pass renders the portrait one step further, so exploring the
 * site is what finishes the drawing. Kept in localStorage so it survives a
 * reload — and it's only ever a list of slugs, nothing personal.
 */
export function GameStateProvider({ children }) {
  const [visited, setVisited] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setVisited(JSON.parse(raw).filter((s) => typeof s === 'string'));
    } catch {
      /* private mode, blocked storage — the site just starts fresh */
    }
    setReady(true);
  }, []);

  const visit = useCallback((slug) => {
    setVisited((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setVisited([]);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => {
    const done = PASSES.filter((p) => visited.includes(p.slug));
    // the portrait is as far along as the furthest pass you've opened
    const pass = done.reduce((m, p) => Math.max(m, p.pass), 0);
    return {
      visited,
      visit,
      reset,
      ready,
      count: done.length,
      total: PASSES.length,
      pass,
      complete: done.length === PASSES.length,
    };
  }, [visited, visit, reset, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGame() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useGame must be used inside GameStateProvider');
  return v;
}
