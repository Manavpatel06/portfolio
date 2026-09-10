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
              <svg viewBox="0 0 300 78" fill="none">
                <path
                  d="M12 64 C10 40 16 14 24 15 C31 16 30 40 32 56 C34 66 40 66 44 54
                     C49 38 54 16 62 17 C70 18 68 44 70 58
                     C72 44 82 34 91 38 C99 42 96 56 90 60 C84 64 78 58 80 50
                     C83 40 94 40 99 50 C103 58 108 60 113 54
                     C117 42 122 34 129 37 C135 40 134 50 133 58
                     C136 46 142 36 150 38 C157 40 156 52 155 59
                     C160 47 168 38 175 41 C182 44 180 56 176 60
                     C184 56 190 44 196 33"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M196 33 C216 40 232 62 252 60 C264 59 272 50 280 42"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
              <a className="link" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </div>

            <p className="colophon mono">
              Four render passes of one drawing, unlocked by exploring rather than scrolling.
              The reticle is a nod to the face scanner that was my first real project. No
              analytics, no cookies, no third-party scripts — the only thing stored is which
              passes you opened, in your own browser.
            </p>
          </div>

          <div className="end-portrait">
            <Portrait pass={complete ? 3 : Math.max(0, (count / total) * 3)} />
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
