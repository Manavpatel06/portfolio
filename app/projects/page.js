'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Backdrop from '../../components/Backdrop';
import { PROJECTS, PROJECT_GROUPS } from '../../lib/content';

export default function ProjectsPage() {
  return (
    <main className="pass" id="main">
      <Backdrop kind="constellation" />
      <div className="pass-inner">
        <motion.header
          className="pass-head"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.45 }}
        >
          <p className="kicker">Inventory · {PROJECTS.length} entries</p>
          <h1 className="display pass-title">ASSET LIBRARY</h1>
          <span className="chapter-genre">Everything that got built</span>
          <p className="pass-hook hand">
            Research, tools, course work and one or two things I would not write the same way
            today. Left in anyway.
          </p>
        </motion.header>

        {PROJECT_GROUPS.map((g, gi) => {
          const items = PROJECTS.filter((p) => p.kind === g.key);
          if (!items.length) return null;
          return (
            <section className="proj-group" key={g.key}>
              <h2 className="proj-group-head mono">
                <span className="tier-dot" />
                {g.label}
                <span className="proj-count">{items.length}</span>
              </h2>
              <div className="proj-grid">
                {items.map((p, i) => (
                  <motion.article
                    className="proj"
                    key={p.name}
                    data-detect={`${p.name} · class: ${p.tag}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + gi * 0.05 + i * 0.04, duration: 0.4, ease: 'easeOut' }}
                  >
                    <div className="proj-top">
                      <h3 className="display">{p.name}</h3>
                      <span className="proj-year mono">{p.year}</span>
                    </div>
                    <p className="proj-tag mono">{p.tag}</p>
                    <p className="proj-line hand">{p.line}</p>
                    <p className="proj-what">{p.what}</p>
                    <ul className="tags">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <div className="proj-foot">
                      {p.badge && <span className="proj-badge">{p.badge}</span>}
                      {p.href && (
                        <a className="repo-link" href={p.href} target="_blank" rel="noreferrer">
                          source →
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>
          );
        })}

        <nav className="pass-nav" aria-label="Continue">
          <Link className="pass-nav-link" href="/pass/final/">
            <span className="mono">← pass 04</span>
            <span className="display">FINAL FRAME</span>
          </Link>
          <Link className="pass-nav-link pass-nav-next" href="/achievements/">
            <span className="mono">trophy case →</span>
            <span className="display">ACHIEVEMENTS</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
