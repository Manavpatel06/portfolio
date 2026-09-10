'use client';

import { useEffect, useRef } from 'react';

/**
 * The detection reticle — the site's signature mechanic, and a nod to the
 * face-scanner that started all this.
 *
 * Fine pointer: follows the cursor, snapping onto anything marked
 * [data-detect] and reading out a label.
 * Coarse pointer (touch): no cursor to follow, so it locks onto whichever
 * detectable thing is nearest the middle of the screen as you scroll.
 */
export default function Reticle() {
  const boxRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const el = boxRef.current;
    const label = labelRef.current;
    if (!el || !label) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    // current + target geometry
    const FREE_W = 42;
    const FREE_H = 42;
    const cur = { x: innerWidth / 2, y: innerHeight / 2, w: FREE_W, h: FREE_H };
    const tgt = { ...cur };
    let text = '';
    let locked = null;
    let raf = 0;
    let visible = false;

    const setLabel = (next) => {
      if (next === text) return;
      text = next;
      label.textContent = next;
    };

    const show = (on) => {
      if (on === visible) return;
      visible = on;
      el.classList.toggle('on', on);
    };

    const aimAt = (node) => {
      const r = node.getBoundingClientRect();
      const pad = 12;
      const m = 10; // keep the frame inside the viewport, whatever the target's size
      const left = Math.max(m, r.left - pad);
      const right = Math.min(innerWidth - m, r.right + pad);
      const top = Math.max(m, r.top - pad);
      const bottom = Math.min(innerHeight - m, r.bottom + pad);
      tgt.x = left;
      tgt.y = top;
      tgt.w = Math.max(60, right - left);
      tgt.h = Math.max(48, bottom - top);
      el.classList.add('locked');
      setLabel(`detected: ${node.dataset.detect}`);
    };

    const aimFree = (x, y) => {
      tgt.w = FREE_W;
      tgt.h = FREE_H;
      tgt.x = x - tgt.w / 2;
      tgt.y = y - tgt.h / 2;
      el.classList.remove('locked');
      setLabel('');
    };

    const onMove = (e) => {
      const node = e.target instanceof Element ? e.target.closest('[data-detect]') : null;
      locked = node || null;
      if (node) aimAt(node);
      else aimFree(e.clientX, e.clientY);
      show(true);
    };

    const onLeave = () => show(false);

    const pickNearest = () => {
      const nodes = Array.from(document.querySelectorAll('[data-detect]'));
      if (!nodes.length) return show(false);
      const mid = innerHeight * 0.46;
      let best = null;
      let bestD = Infinity;
      for (const n of nodes) {
        const r = n.getBoundingClientRect();
        if (r.bottom < 40 || r.top > innerHeight - 40) continue;
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = n;
        }
      }
      locked = best;
      if (best) {
        aimAt(best);
        show(true);
      } else {
        show(false);
      }
    };

    const onScroll = () => {
      if (coarse) pickNearest();
      else if (locked && document.contains(locked)) aimAt(locked);
    };

    const tick = () => {
      // tight enough to read as a cursor, loose enough to feel like a scope
      const k = reduced ? 1 : locked ? 0.2 : 0.42;
      cur.x += (tgt.x - cur.x) * k;
      cur.y += (tgt.y - cur.y) * k;
      cur.w += (tgt.w - cur.w) * k;
      cur.h += (tgt.h - cur.h) * k;
      el.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`;
      el.style.width = `${cur.w.toFixed(1)}px`;
      el.style.height = `${cur.h.toFixed(1)}px`;
      raf = requestAnimationFrame(tick);
    };

    if (coarse) {
      pickNearest();
    } else {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="reticle" ref={boxRef} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
        <g fill="none" stroke="var(--acc)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <path d="M0 22 V0 H22" />
          <path d="M78 0 H100 V22" />
          <path d="M100 78 V100 H78" />
          <path d="M22 100 H0 V78" />
        </g>
      </svg>
      <span className="reticle-cross" aria-hidden="true">
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
          <g stroke="var(--acc)" strokeWidth="1.1" strokeLinecap="round">
            <path d="M9.5 0.5 V5" />
            <path d="M9.5 14 V18.5" />
            <path d="M0.5 9.5 H5" />
            <path d="M14 9.5 H18.5" />
          </g>
          <circle cx="9.5" cy="9.5" r="1.15" fill="var(--acc)" />
        </svg>
      </span>
      <span className="reticle-label" ref={labelRef} />
    </div>
  );
}
