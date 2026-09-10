'use client';

import { useEffect, useRef } from 'react';

/**
 * Per-level background sketches, drawn on canvas.
 *
 * Each one draws the subject of its own chapter rather than generic
 * decoration: a face mesh for the computer-vision chapter, a course
 * constellation for the degree, a radar sweep and commit feed for the timed
 * builds, a three-agent graph for the current role.
 *
 * All of them are pencil-weight and sit far behind the text.
 */
export default function Backdrop({ kind = 'mesh' }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const fit = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // ---- deterministic scatter so the sketch is the same on every load ----
    let seed = 20260910;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const reseed = () => {
      seed = 20260910;
    };

    const INK = 'rgba(90, 88, 82, 1)';

    /* ---------------- face mesh: detection over a portrait grid --------- */
    let meshPts = [];
    const buildMesh = () => {
      reseed();
      meshPts = [];
      const cx = w * 0.5;
      const cy = h * 0.48;
      const rx = Math.min(w, h) * 0.26;
      const ry = rx * 1.25;
      for (let ring = 1; ring <= 6; ring += 1) {
        const n = 6 + ring * 5;
        for (let i = 0; i < n; i += 1) {
          const a = (i / n) * Math.PI * 2 + ring * 0.22;
          const k = ring / 6;
          meshPts.push({
            x: cx + Math.cos(a) * rx * k,
            y: cy + Math.sin(a) * ry * k * (1 + 0.12 * Math.sin(a)),
            p: rnd(),
          });
        }
      }
    };

    const drawMesh = () => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.6;
      ctx.globalAlpha = 0.5;
      for (let i = 0; i < meshPts.length; i += 1) {
        const a = meshPts[i];
        for (let j = i + 1; j < meshPts.length; j += 1) {
          const b = meshPts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < Math.min(w, h) * 0.075) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.85;
      for (const p of meshPts) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.9 + p.p * 8);
        ctx.fillStyle = p.p > 0.93 ? `rgba(215,80,42,${0.35 + pulse * 0.5})` : 'rgba(90,88,82,0.5)';
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      }
      // scanning bracket sweeping down the face
      const sy = ((t * 26) % (h * 0.8)) + h * 0.08;
      ctx.strokeStyle = 'rgba(215,80,42,0.5)';
      ctx.lineWidth = 1;
      const bw = Math.min(w, h) * 0.3;
      ctx.beginPath();
      ctx.moveTo(w / 2 - bw, sy);
      ctx.lineTo(w / 2 + bw, sy);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    /* ------------- constellation: the course skill tree ---------------- */
    let stars = [];
    const buildStars = () => {
      reseed();
      stars = [];
      const tiers = [3, 2, 1];
      tiers.forEach((tier, ti) => {
        const count = tier === 1 ? 3 : tier === 2 ? 3 : 4;
        for (let i = 0; i < count; i += 1) {
          stars.push({
            x: w * (0.16 + (i + 0.5) * (0.68 / count)) + (rnd() - 0.5) * w * 0.06,
            y: h * (0.22 + ti * 0.26) + (rnd() - 0.5) * h * 0.05,
            tier,
            p: rnd(),
          });
        }
      });
    };

    const drawStars = () => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.45;
      for (const a of stars) {
        for (const b of stars) {
          if (b.tier !== a.tier - 1) continue;
          if (Math.abs(a.x - b.x) > w * 0.3) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      for (const s of stars) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 + s.p * 6);
        const live = s.tier === 3;
        ctx.beginPath();
        ctx.arc(s.x, s.y, live ? 4 + pulse * 1.6 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = live
          ? `rgba(215,80,42,${0.45 + pulse * 0.35})`
          : 'rgba(90,88,82,0.42)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(90,88,82,0.55)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    };

    /* ------------------ radar: the timed-build HUD --------------------- */
    const drawRadar = () => {
      const cx = w * 0.72;
      const cy = h * 0.42;
      const R = Math.min(w, h) * 0.34;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.4;
      for (let i = 1; i <= 4; i += 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * i) / 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.stroke();
      }
      // sweep
      const a0 = t * 0.7;
      const g = ctx.createConicGradient ? null : null;
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = 'rgba(215,80,42,0.75)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
      ctx.stroke();
      // contacts
      reseed();
      ctx.globalAlpha = 1;
      for (let i = 0; i < 7; i += 1) {
        const ang = rnd() * Math.PI * 2;
        const rad = (0.25 + rnd() * 0.7) * R;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        const delta = ((a0 - ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const fade = Math.max(0, 1 - delta / 1.5);
        ctx.fillStyle = `rgba(215,80,42,${0.15 + fade * 0.7})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.6 + fade * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      // scanlines
      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 4) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    /* ----------- agents: three specialists over a graph memory --------- */
    let mem = [];
    const buildMem = () => {
      reseed();
      mem = [];
      for (let i = 0; i < 34; i += 1) {
        mem.push({ x: rnd(), y: rnd(), p: rnd() });
      }
    };

    const drawAgents = () => {
      const gy = h * 0.68;
      const gh = h * 0.26;
      // graph memory field
      ctx.strokeStyle = INK;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 0.6;
      const pts = mem.map((m) => ({ x: w * (0.08 + m.x * 0.84), y: gy + m.y * gh }));
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < w * 0.11) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      pts.forEach((p, i) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + mem[i].p * 7);
        ctx.fillStyle = `rgba(90,88,82,${0.3 + pulse * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      // three agents above, each pulling from the field
      const ax = [0.26, 0.5, 0.74].map((f) => w * f);
      const ay = h * 0.3;
      ctx.lineWidth = 1;
      ax.forEach((x, i) => {
        const phase = t * 1.2 + i * 2.1;
        const pulse = 0.5 + 0.5 * Math.sin(phase);
        ctx.strokeStyle = `rgba(215,80,42,${0.25 + pulse * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, ay, 22 + pulse * 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(90,88,82,0.4)`;
        ctx.beginPath();
        ctx.moveTo(x, ay + 24);
        ctx.lineTo(x, gy - 6);
        ctx.stroke();
        // a packet travelling down into memory
        const ty = ay + 26 + ((phase * 26) % (gy - ay - 34));
        ctx.fillStyle = 'rgba(215,80,42,0.6)';
        ctx.fillRect(x - 1.6, ty, 3.2, 6);
      });
    };

    const build = () => {
      fit();
      if (kind === 'mesh') buildMesh();
      if (kind === 'constellation') buildStars();
      if (kind === 'agents') buildMem();
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      if (kind === 'mesh') drawMesh();
      else if (kind === 'constellation') drawStars();
      else if (kind === 'radar') drawRadar();
      else if (kind === 'agents') drawAgents();
      if (!reduced) {
        t += 1 / 60;
        raf = requestAnimationFrame(frame);
      }
    };

    const onResize = () => {
      build();
      if (reduced) frame();
    };

    build();
    frame();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [kind]);

  return <canvas className="backdrop" ref={ref} aria-hidden="true" />;
}
