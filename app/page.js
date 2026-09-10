'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Portrait from '../components/Portrait';
import { useGame } from '../components/GameState';
import { PASSES, PROFILE, PROJECTS } from '../lib/content';

function Diff({ n }) {
  return (
    <span className="diff" title={`difficulty ${n} of 4`}>
      {[1, 2, 3, 4].map((i) => (
        <i key={i} className={i <= n ? 'diff-on' : ''} />
      ))}
    </span>
  );
}

export default function Hub() {
  const { visited, pass, count, total, complete, ready } = useGame();
  const ceiling = ready ? Math.max(1, pass) : 1;

  return (
    <main className="hub" id="main">
      <div className="hub-grid">
        <section className="hub-intro">
          <p className="kicker">{PROFILE.handle} — pass select</p>
          <h1 className="display hub-title">
            MANAV <em>PATEL</em>
          </h1>
          <p className="hub-role">{PROFILE.role}</p>
          <p className="hub-blurb">{PROFILE.blurb}</p>
          <p className="hub-rule hand">
            {complete
              ? 'Every pass rendered. The drawing is finished — and so is the tour.'
              : 'Open a pass to render the next layer of the drawing. Four passes, four layers.'}
          </p>
          <div className="hub-meta">
            <span>{PROFILE.location}</span>
            <span>M.S. Computer Science · ASU</span>
            <span>Software Developer · HydraWav3</span>
          </div>

          <div className="hub-links">
            <a className="link link--primary" href={`mailto:${PROFILE.email}`}>
              email
            </a>
            <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="link" href={PROFILE.resume} target="_blank" rel="noreferrer">
              résumé (PDF)
            </a>
          </div>
        </section>

        <section className="hub-portrait" aria-hidden="true">
          <Portrait from={0} to={ceiling} />
          <p className="hub-portrait-cap mono">
            render state · <b>{count}</b>/{total} passes · scroll to draw
          </p>
        </section>
      </div>

      <nav className="levels" aria-label="Chapters">
        <p className="levels-head mono">select a pass</p>
        <ul className="level-list">
          {PASSES.map((p, i) => {
            const done = visited.includes(p.slug);
            return (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.07, duration: 0.4, ease: 'easeOut' }}
              >
                <Link
                  href={`/pass/${p.slug}/`}
                  className={`level ${done ? 'level--done' : ''}`}
                  data-detect={p.detect}
                >
                  <span className="level-n">{p.n}</span>
                  <span className="level-main">
                    <span className="level-title display">{p.title}</span>
                    <span className="level-sum">{p.summary}</span>
                    <span className="level-tags mono">
                      <span className="level-genre">{p.genre}</span>
                      <span>{p.era}</span>
                    </span>
                  </span>
                  <span className="level-right">
                    <Diff n={p.difficulty} />
                    <span className={`level-state mono ${done ? 'is-done' : ''}`}>
                      {done ? 'rendered' : 'not rendered'}
                    </span>
                  </span>
                  <span className="level-go" aria-hidden="true">
                    <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
                      <path
                        d="M1 6h19M15 1l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>

        <ul className="side-list">
          <li>
            <Link className="side" href="/projects/" data-detect="projects · class: inventory">
              <span className="side-tag mono">inventory</span>
              <span className="side-title display">ASSET LIBRARY</span>
              <span className="side-sum">
                {PROJECTS.length} projects — research, tools and the first bad one.
              </span>
            </Link>
          </li>
          <li>
            <Link className="side" href="/achievements/" data-detect="achievements · class: trophy-case">
              <span className="side-tag mono">trophy case</span>
              <span className="side-title display">ACHIEVEMENTS</span>
              <span className="side-sum">One patent, three papers, three hackathon wins.</span>
            </Link>
          </li>
          <li>
            <Link className="side" href="/margin/" data-detect="side quests · class: personal-builds">
              <span className="side-tag mono">side quests</span>
              <span className="side-title display">MARGIN SKETCHES</span>
              <span className="side-sum">NOVA and Inkless — what gets built after hours.</span>
            </Link>
          </li>
          <li>
            <Link className="side" href="/contact/" data-detect="contact · class: send-signal">
              <span className="side-tag mono">end screen</span>
              <span className="side-title display">SIGNATURE</span>
              <span className="side-sum">Links, and the fastest way to reach me.</span>
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
