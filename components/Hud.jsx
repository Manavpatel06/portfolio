'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from './GameState';
import { PASSES } from '../lib/content';

/** Persistent game HUD: where you are, how much of the drawing you've rendered. */
export function Hud() {
  const { count, total, complete, reset } = useGame();
  const path = usePathname();
  const onHub = path === '/' || path === '';

  return (
    <header className="hud-bar">
      {onHub ? (
        <span className="hud-id">
          <b>manav.render()</b>
        </span>
      ) : (
        <Link className="hud-id hud-back" href="/">
          <svg width="13" height="11" viewBox="0 0 13 11" fill="none" aria-hidden="true">
            <path
              d="M6 1 1 5.5 6 10M1 5.5h11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <b>pass select</b>
        </Link>
      )}

      <div className="hud-meter" title="Passes rendered">
        <span className="hud-meter-label">rendered</span>
        <span className="hud-pips">
          {PASSES.map((p, i) => (
            <i key={p.slug} className={i < count ? 'pip pip--on' : 'pip'} />
          ))}
        </span>
        <span className="hud-meter-count">
          {count}/{total}
        </span>
      </div>

      {complete && (
        <button type="button" className="hud-reset" onClick={reset} title="Clear progress">
          reset
        </button>
      )}
    </header>
  );
}

/**
 * Level-load screen between routes. Games earn their loading screens; this one
 * is short enough to read as a transition rather than a wait.
 */
export function LoadCurtain() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const p = PASSES.find((x) => path?.includes(x.slug));
    if (path === '/' || path === '') setLabel('PASS SELECT');
    else if (p) setLabel(`PASS ${p.n} · ${p.title}`);
    else if (path?.includes('projects')) setLabel('ASSET LIBRARY');
    else if (path?.includes('achievements')) setLabel('ACHIEVEMENTS');
    else if (path?.includes('margin')) setLabel('MARGIN SKETCHES');
    else if (path?.includes('contact')) setLabel('SIGNATURE');
    else setLabel('LOADING');

    setShow(true);
    const t = setTimeout(() => setShow(false), 330);
    return () => clearTimeout(t);
  }, [path]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="curtain"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <div className="curtain-inner">
            <p className="curtain-label">{label}</p>
            <div className="curtain-track">
              <motion.div
                className="curtain-fill"
                initial={{ width: '4%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.32, ease: 'easeInOut' }}
              />
            </div>
            <p className="curtain-sub">rendering…</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
