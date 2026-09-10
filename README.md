# Render Passes — Manav Patel's portfolio

A portfolio shaped like a game. The hub is a **pass select** screen; each of
the four passes is its own page with its own genre treatment and its own
animated background sketch. The portrait renders as you
scroll — construction lines → linework → graphite → full colour — and how far
it can get is set by how many passes you've opened.

Static Next.js. No database, no API routes, no server: it exports to plain
files and runs on Vercel's free tier indefinitely.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build it

```bash
npm run build      # static files land in ./out
```

`next.config.mjs` sets `output: 'export'`, so every route is prerendered to
plain HTML.

## Deploy it

1. Push this folder to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Next.js**. Change nothing else.
4. Deploy.

No environment variables, no server runtime. Add your domain under
**Project → Settings → Domains**.

---

## Routes

| Route | What it is |
| --- | --- |
| `/` | Pass select — the hub, with the portrait at your current render state |
| `/pass/wireframe` | Pass 01 · GRIET, the lab, and the face scanner |
| `/pass/textures` | Pass 02 · the ASU skill tree |
| `/pass/lighting` | Pass 03 · hackathons, as a timed-build HUD |
| `/pass/final` | Pass 04 · HydraWav3 and the Wava rebuild |
| `/projects` | Asset library — every project, grouped |
| `/achievements` | Trophy case — patent, papers, record |
| `/margin` | Side quests — NOVA and Inkless |
| `/contact` | End screen — signature and links |

---

## The game layer

**Progress.** `components/GameState.jsx` keeps one list: which passes you've
opened. It lives in `localStorage`, so it survives a reload and nothing leaves
the browser. The HUD pips and the portrait both read from it, and the reset
button appears once all four are done.

**Rendering the portrait.** `components/Portrait.jsx` takes `from` and `to`
and interpolates between them on page scroll, so the drawing fills in as you
read. On the hub, `to` is the furthest layer you've unlocked; on a pass page
it runs from the previous layer to that pass's own.

**Level load.** `LoadCurtain` in `components/Hud.jsx` covers the screen for
about 330 ms on every route change with the pass name and a filling bar —
short enough to read as a transition rather than a wait.

**The reticle.** `components/Reticle.jsx` follows the cursor and snaps onto
anything carrying `data-detect="label"`. On touch it locks onto whichever
detectable thing is nearest the middle of the screen instead. Add
`data-detect` to any element and it's picked up automatically.

**Backgrounds.** `components/Backdrop.jsx` draws each level's subject on
canvas rather than generic decoration: a face mesh with a scanning bar for the
computer-vision chapter, a course constellation for the degree, a radar sweep
for the timed builds, and three agents feeding a graph-memory field for the
current role. All of them stop animating under `prefers-reduced-motion`.

---

## Where to edit things

| I want to change… | Open |
| --- | --- |
| **Any text** — roles, courses, projects, links | `lib/content.js` |
| Colours, type, spacing | `app/globals.css` (tokens in `:root`) |
| The hub / pass select | `app/page.js` |
| A pass page's layout | `components/PassDetail.jsx` |
| Background sketches | `components/Backdrop.jsx` |
| Title, description, social preview | `app/layout.js` |

`lib/content.js` is the file to reach for first — almost everything you'd
update after a new role or a shipped project is a string in there.

### Adding a pass

Add an entry to `PASSES` in `lib/content.js` with a `slug`, `pass` number and
`bg`. The route generates itself — `app/pass/[slug]/page.js` builds one page
per entry at build time.

---

## The portrait

Four layers in `public/portrait/`:

| File | Pass | What it is |
| --- | --- | --- |
| `pass0.svg` | 0 | Construction guides, measured off the portrait's own landmarks |
| `line.webp` | 1 | Line art, derived from the artwork's colour edges |
| `tone.webp` | 2 | Three graphite tones |
| `colour.webp` | 3 | The finished anime portrait |

`line.webp` and `tone.webp` are CSS masks, not images, so their ink colour
comes from `--graphite`. To swap the portrait, replace all four files at the
same aspect ratio (1000 × 1000).

---

## Notes

- Fonts self-hosted through Fontsource — no Google request, no build-time
  network dependency.
- No analytics, no cookies, no third-party scripts.
- `prefers-reduced-motion` stops the canvas animations, the reticle easing and
  the level-list hover.
- Roughly 155 KB of JavaScript on first load, including React and Framer
  Motion.
