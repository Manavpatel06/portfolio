'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Portrait from '../../components/Portrait';
import { useGame } from '../../components/GameState';
import { PROFILE } from '../../lib/content';

export default function ContactPage() {
  const { count, total, complete } = useGame();

  return (
    <main className="pass endscreen" id="main">
      <div className="pass-inner">
        <motion.div
          className="end-grid"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
        >
          <div>
            <p className="kicker">End screen</p>
            <h1 className="display pass-title">SIGNATURE</h1>
            <p className="pass-hook hand">
              {complete
                ? 'All four passes rendered. That’s the whole drawing.'
                : `${count} of ${total} passes rendered — the rest of the drawing is still back there.`}
            </p>

            <div className="sig-mark" aria-hidden="true">
              <span className="sig-name hand">Manav Patel</span>
              <svg className="sig-rule" viewBox="0 0 300 18" fill="none" preserveAspectRatio="none">
                <path
                  d="M4 12 C60 4 108 16 156 9 C204 2 250 13 296 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="links">
              <a
                className="link link--primary"
                href={`mailto:${PROFILE.email}`}
                data-detect="contact · class: send-signal"
              >
                send a signal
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
              <a className="link" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>

            <p className="colophon mono">
              One drawing in four render passes. It fills in as you scroll, and how far it
              can get is set by how many passes you have opened. The reticle is a nod to the
              face scanner that was my first real project. No analytics, no cookies, no
              third-party scripts — the only thing stored is which passes you opened, in your
              own browser.
            </p>
          </div>

          <div className="end-portrait">
            <Portrait from={0} to={complete ? 3 : Math.max(1, (count / total) * 3)} />
            <p className="hub-portrait-cap mono">
              render state · <b>{count}</b>/{total} passes
            </p>
          </div>
        </motion.div>

        <nav className="pass-nav" aria-label="Back">
          <Link className="pass-nav-link" href="/margin/">
            <span className="mono">← side quests</span>
            <span className="display">MARGIN SKETCHES</span>
          </Link>
          <Link className="pass-nav-link pass-nav-next" href="/">
            <span className="mono">pass select →</span>
            <span className="display">START OVER</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
