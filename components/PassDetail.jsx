'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Backdrop from './Backdrop';
import Portrait from './Portrait';
import { useGame } from './GameState';
import { PASSES, COURSES, TIERS, HACKATHONS } from '../lib/content';

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.5 + i * 0.08, duration: 0.45, ease: 'easeOut' },
});

/* ---------------- per-genre bodies ---------------- */

function Wireframe() {
  return (
    <div className="retro">
      <ul className="beats">
        <li>
          <span className="beat-y mono">2021</span>
          <span className="beat-t">B.Tech begins at GRIET, Hyderabad</span>
        </li>
        <li>
          <span className="beat-y mono">2022</span>
          <span className="beat-t">First working build — the face and licence scanner</span>
        </li>
        <li>
          <span className="beat-y mono">2022–25</span>
          <span className="beat-t">Advanced Academic Center — detection research and mentoring</span>
        </li>
        <li>
          <span className="beat-y mono">2024</span>
          <span className="beat-t">Smart glasses: patent filed, first paper published</span>
        </li>
        <li>
          <span className="beat-y mono">2025</span>
          <span className="beat-t">Graduate, two more papers, leave for Arizona</span>
        </li>
      </ul>
      <p className="retro-note hand">
        The whole game, from the beginning: find the thing that matters, hold on to it.
      </p>
    </div>
  );
}

function Textures() {
  const groups = [3, 2, 1];
  return (
    <div className="tree">
      {groups.map((tier) => {
        const items = [...COURSES.current, ...COURSES.done].filter((c) => c.tier === tier);
        if (!items.length) return null;
        const live = tier === 3;
        return (
          <div className="tree-group" key={tier}>
            <h3>
              <span className={live ? 'tier-dot tier-dot--live' : 'tier-dot'} />
              {TIERS[tier]}
            </h3>
            <ul className="tree-nodes">
              {items.map((c) => (
                <li key={c.code} className={`node ${live ? 'node--live' : 'node--done'}`}>
                  <span className="node-dot" />
                  <span className="node-code">{c.code}</span>
                  <span className="node-name">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function Lighting() {
  return (
    <div className="hud-cards">
      {HACKATHONS.map((h) => (
        <article className="hud-card" key={h.name} data-detect={`${h.name} · class: timed-build`}>
          <div className="hud-top">
            <h3>{h.name}</h3>
            <span className="hud-clock">{h.clock}</span>
          </div>
          <p className="hud-obj mono">
            <span className="obj-marker" /> objective — {h.objective}
          </p>
          <p className="hud-team mono">
            {h.team} · {h.when}
          </p>
          <p className="hud-what">{h.what}</p>
          {h.extra && <p className="hud-extra">{h.extra}</p>}
          <ul className="tags">
            {h.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {h.href && (
            <a className="repo-link" href={h.href} target="_blank" rel="noreferrer">
              {h.linkLabel}
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function FinalFrame() {
  return (
    <div className="wava">
      <p className="kicker">Wava · architecture</p>
      <div className="wava-agents">
        {['Understanding', 'Reasoning', 'Communication'].map((a) => (
          <div className="wava-agent" key={a}>
            <span className="wava-agent-name">{a}</span>
          </div>
        ))}
      </div>
      <div className="wava-bus">shared graph memory</div>
      <p className="wava-note hand">
        Three stages you can test on their own, instead of one prompt that fails in ways you
        can’t isolate.
      </p>
      <div className="progress">
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: '62%' }}
            transition={{ delay: 0.8, duration: 0.9, ease: 'easeOut' }}
          />
        </div>
        <p className="progress-label mono">
          <span>still rendering…</span>
          <span>term ends Dec 12</span>
        </p>
      </div>
    </div>
  );
}

const BODIES = { wireframe: Wireframe, textures: Textures, lighting: Lighting, final: FinalFrame };

/* ---------------- the page ---------------- */

export default function PassDetail({ slug }) {
  const { visit, visited } = useGame();
  const idx = PASSES.findIndex((p) => p.slug === slug);
  const p = PASSES[idx];
  const prev = PASSES[idx - 1];
  const next = PASSES[idx + 1];
  const Body = BODIES[slug];
  const alreadyDone = visited.includes(slug);

  useEffect(() => {
    const t = setTimeout(() => visit(slug), 900);
    return () => clearTimeout(t);
  }, [slug, visit]);

  if (!p) return null;

  return (
    <main className="pass" id="main">
      <Backdrop kind={p.bg} />

      <aside className="pass-portrait" aria-hidden="true">
        <Portrait from={Math.max(0, p.pass - 1)} to={p.pass} />
        <p className="pass-portrait-cap mono">rendering · pass {p.n}</p>
      </aside>

      <div className="pass-inner">
        <motion.header className="pass-head" {...rise(0)}>
          <p className="kicker">
            Pass {p.n} · {p.era}
          </p>
          <h1 className="display pass-title">{p.title}</h1>
          <span className="chapter-genre">{p.genre}</span>
          <p className="pass-hook hand">{p.hook}</p>
        </motion.header>

        <motion.div className="pass-lead" {...rise(1)}>
          <p className="pass-intro">{p.intro}</p>
          <dl className="statblock">
            {p.stats.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div className="pass-body" {...rise(2)}>
          {Body && <Body />}
        </motion.div>

        {p.blocks?.length > 0 && (
          <motion.div className="pass-blocks" {...rise(3)}>
            {p.blocks.map((b) => (
              <section key={b.h}>
                <h2>{b.h}</h2>
                <p>{b.p}</p>
              </section>
            ))}
          </motion.div>
        )}

        <motion.div className="unlock" {...rise(4)}>
          <div className="unlock-art">
            <Portrait pass={p.pass} />
          </div>
          <div className="unlock-copy">
            <p className="kicker">{alreadyDone ? 'Layer rendered' : 'Layer unlocked'}</p>
            <p className="unlock-line display">{p.unlock.split(' — ')[0]}</p>
            <p className="unlock-sub">{p.unlock.split(' — ')[1]}</p>
          </div>
        </motion.div>

        <motion.nav className="pass-nav" {...rise(5)} aria-label="Passes">
          {prev ? (
            <Link className="pass-nav-link" href={`/pass/${prev.slug}/`}>
              <span className="mono">← pass {prev.n}</span>
              <span className="display">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="pass-nav-link pass-nav-next" href={`/pass/${next.slug}/`}>
              <span className="mono">pass {next.n} →</span>
              <span className="display">{next.title}</span>
            </Link>
          ) : (
            <Link className="pass-nav-link pass-nav-next" href="/projects/">
              <span className="mono">inventory →</span>
              <span className="display">ASSET LIBRARY</span>
            </Link>
          )}
        </motion.nav>
      </div>
    </main>
  );
}
