'use client';

import { useEffect, useRef, useState } from 'react';

const LAYERS = ['p-construction', 'p-line', 'p-tone', 'p-colour'];

/**
 * Scroll progress of the page, 0 at the top and 1 at the bottom. Short pages
 * (nothing to scroll) report 1 so the drawing still finishes.
 */
function useScrollProgress() {
  const [t, setT] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const doc = document.documentElement;
      const span = doc.scrollHeight - window.innerHeight;
      if (span < 80) {
        setT(1);
        return;
      }
      const raw = window.scrollY / span;
      setT(raw < 0 ? 0 : raw > 1 ? 1 : raw);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // layout settles after fonts and the canvas backdrop mount
    const settle = setTimeout(read, 400);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return t;
}

/**
 * The four stacked layers of one drawing — construction guides, linework,
 * graphite, colour. The drawing renders as you scroll: `from` is where it
 * stands at the top of the page, `to` where it lands at the bottom. Pass a
 * fixed `pass` instead to freeze it at one layer.
 */
export default function Portrait({ from = 0, to = 3, pass, className = '' }) {
  const t = useScrollProgress();
  const held = useRef(0);

  let value;
  if (typeof pass === 'number') {
    value = pass;
  } else {
    const target = from + (to - from) * t;
    // never runs backwards within a page: the drawing only ever gets further along
    held.current = Math.max(held.current, target);
    value = held.current;
  }

  return (
    <div className={`portrait ${className}`} aria-hidden="true">
      {LAYERS.map((cls, i) => (
        <div
          key={cls}
          className={cls}
          style={{ opacity: Math.max(0, Math.min(1, 1 - Math.abs(value - i))) }}
        />
      ))}
    </div>
  );
}
