// Fonts are self-hosted via Fontsource — no third-party request at runtime,
// no network needed at build time, and no layout shift from a late webfont.
import '@fontsource/bangers/400.css';
import '@fontsource/caveat/500.css';
import '@fontsource/caveat/600.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';

import './globals.css';
import Shell from '../components/Shell';

export const metadata = {
  title: { default: 'Manav Patel — Render Passes', template: '%s' },
  description:
    'Computer vision, machine learning and software. M.S. Computer Science at Arizona State, software developer at HydraWav3. One patent, three papers, three hackathon wins.',
  openGraph: {
    title: 'Manav Patel — Render Passes',
    description:
      'A portfolio that draws itself in four passes. Computer vision, ML and software.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Manav Patel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manav Patel — Render Passes',
    description: 'A portfolio that draws itself in four passes.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#ECE9E1',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
