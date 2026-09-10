'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Backdrop from '../../components/Backdrop';
import { ACHIEVEMENTS } from '../../lib/content';

function Row({ item, i, badge }) {
  return (
    <motion.article
      className="ach"
      data-detect={`${item.title} · class: ${badge.toLowerCase()}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 + i * 0.06, duration: 0.42, ease: 'easeOut' }}
    >
      <span className="ach-badge mono">{badge}</span>
      <div className="ach-main">
        <h3>{item.title}</h3>
        <p className="ach-id mono">{item.id || item.venue}</p>
        <p className="ach-body">{item.body}</p>
      </div>
    </motion.article>
  );
}

export default function AchievementsPage() {
  const total =
    ACHIEVEMENTS.patents.length + ACHIEVEMENTS.papers.length + ACHIEVEMENTS.other.length;

  return (
    <main className="pass" id="main">
      <Backdrop kind="radar" />
      <div className="pass-inner">
        <motion.header
          className="pass-head"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.45 }}
        >
          <p className="kicker">Trophy case · {total} entries</p>
          <h1 className="display pass-title">ACHIEVEMENTS</h1>
          <span className="chapter-genre">One patent, three papers</span>
          <p className="pass-hook hand">
            Most of this came out of three years in one lab, which is longer than any of it
            looks from the outside.
          </p>
        </motion.header>

        <div className="ach-list">
          {ACHIEVEMENTS.patents.map((a, i) => (
            <Row key={a.title} item={a} i={i} badge="PATENT" />
          ))}
          {ACHIEVEMENTS.papers.map((a, i) => (
            <Row key={a.title} item={a} i={i + 1} badge="PAPER" />
          ))}
          {ACHIEVEMENTS.other.map((a, i) => (
            <Row key={a.title} item={a} i={i + 4} badge="RECORD" />
          ))}
        </div>

        <nav className="pass-nav" aria-label="Continue">
          <Link className="pass-nav-link" href="/projects/">
            <span className="mono">← inventory</span>
            <span className="display">ASSET LIBRARY</span>
          </Link>
          <Link className="pass-nav-link pass-nav-next" href="/margin/">
            <span className="mono">side quests →</span>
            <span className="display">MARGIN SKETCHES</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
