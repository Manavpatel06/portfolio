'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Backdrop from '../../components/Backdrop';
import { MARGIN } from '../../lib/content';

export default function MarginPage() {
  return (
    <main className="pass" id="main">
      <Backdrop kind="agents" />
      <div className="pass-inner">
        <motion.header
          className="pass-head"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.45 }}
        >
          <p className="kicker">Side quests · optional</p>
          <h1 className="display pass-title">MARGIN SKETCHES</h1>
          <span className="chapter-genre">Sketchbook margin</span>
          <p className="pass-hook hand">
            Drawn smaller and off to the edge — the things I build once the day job is done.
          </p>
        </motion.header>

        <div className="quests">
          {MARGIN.map((m, i) => (
            <motion.article
              className="quest"
              key={m.slug}
              data-detect={m.detect}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62 + i * 0.1, duration: 0.45, ease: 'easeOut' }}
            >
              <div className="quest-head">
                <h2 className="display">{m.name}</h2>
                <span className="quest-tag mono">{m.tag}</span>
              </div>
              <p className="quest-line hand">{m.line}</p>
              <p className="quest-what">{m.what}</p>
              <ul className="tags">
                {m.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <a className="repo-link" href={m.href} target="_blank" rel="noreferrer">
                {m.linkLabel}
              </a>
            </motion.article>
          ))}
        </div>

        <motion.nav
          className="pass-nav"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          aria-label="Continue"
        >
          <Link className="pass-nav-link" href="/achievements/">
            <span className="mono">← trophy case</span>
            <span className="display">ACHIEVEMENTS</span>
          </Link>
          <Link className="pass-nav-link pass-nav-next" href="/contact/">
            <span className="mono">end screen →</span>
            <span className="display">SIGNATURE</span>
          </Link>
        </motion.nav>
      </div>
    </main>
  );
}
