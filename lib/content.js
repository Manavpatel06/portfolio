// Everything the site says lives here. Edit copy without touching layout.

export const PROFILE = {
  name: 'Manav Patel',
  handle: 'manav.render()',
  role: 'Software · Machine Learning · AI engineering',
  blurb:
    'M.S. Computer Science at Arizona State. I run the software side of a startup by day, and build agents and capture tools at night.',
  github: 'https://github.com/Manavpatel06',
  linkedin: 'https://www.linkedin.com/in/manav-patel-864629229',
  email: 'manavpatel0606@gmail.com',
  location: 'Tempe, Arizona',
};

/**
 * Each pass is a level. `slug` is the route, `pass` is which portrait layer
 * it unlocks, `bg` picks the animated background sketch.
 */
export const PASSES = [
  {
    slug: 'wireframe',
    n: '01',
    pass: 1,
    title: 'WIREFRAME',
    genre: 'Retro / pixel',
    era: 'Undergrad',
    difficulty: 1,
    hook: 'Low-res lines resolve into a first idea worth finishing.',
    summary: 'Where detection became the thread.',
    bg: 'mesh',
    detect: 'face_scanner · class: computer-vision · conf 0.91',
    intro:
      'Undergraduate computer science, plus cloud computing and machine learning on the side. The first thing I built that genuinely worked was a face scanner — and the idea behind it, that a machine can be taught to find the thing that matters in a mess of pixels, is the thread running through everything since.',
    stats: [
      ['DEGREE', 'B.Tech · Computer Science'],
      ['FIRST BUILD', 'face_scanner'],
      ['DOMAIN', 'computer vision'],
      ['ABILITY GAINED', 'the reticle'],
    ],
    blocks: [
      {
        h: 'The first build',
        p: 'A face scanner: find the face in the frame, lock onto it, hold the lock while it moves. Simple to describe and unforgiving to get right — lighting changes, the subject turns, the box drifts. Debugging it taught me more than the coursework did, because there was no partial credit. Either the box was on the face or it wasn’t.',
      },
      {
        h: 'What it set up',
        p: 'Everything I’ve built since has the same shape: take a stream of noisy input, decide what in it is worth keeping, act on that. A voice agent deciding what you actually asked for. A note-taker deciding which sentence in an hour of talking was the commitment. A proxy deciding whether an agent really finished the job. Same problem, different frames.',
      },
      {
        h: 'Groundwork',
        p: 'Cloud computing and machine learning coursework alongside the degree, which is why the graduate work later started from applied ground rather than theory.',
      },
    ],
    unlock: 'THE RETICLE — the detection box that follows you through the rest of this site.',
  },
  {
    slug: 'textures',
    n: '02',
    pass: 2,
    title: 'TEXTURES',
    genre: 'Open-world RPG',
    era: 'ASU · graduate',
    difficulty: 2,
    hook: 'A skill tree, inked in one node at a time.',
    summary: 'Nine courses, one direction.',
    bg: 'constellation',
    detect: 'ASU · class: graduate-coursework · conf 0.95',
    intro:
      'M.S. Computer Science at Arizona State University, coursework track. I picked courses that stack rather than scatter — perception and image processing underneath, planning and knowledge representation in the middle, language and statistical learning on top.',
    stats: [
      ['PROGRAM', 'M.S. Computer Science'],
      ['SCHOOL', 'Arizona State University'],
      ['TRACK', 'Coursework (non-thesis)'],
      ['TERM', 'Fall 2026 · 10 credit hours'],
    ],
    blocks: [
      {
        h: 'How the tree is laid out',
        p: 'Perception first — image processing and robotics perception, the machinery for getting structure out of raw signal. Then reasoning: planning and learning methods, knowledge representation. Then scale and language: distributed databases, statistical machine learning, semantic web mining, and natural language processing. Software design sits underneath all of it, because none of it ships without it.',
      },
      {
        h: 'Coursework that feeds the work',
        p: 'The NLP course is where Inkless is headed as a term project — the note-taker is a real distillation problem, and the course is the right place to be rigorous about it. Curricular practical training ties the HydraWav3 role formally into the degree.',
      },
    ],
    unlock: 'GRAPHITE — the portrait picks up shading and form.',
  },
  {
    slug: 'lighting',
    n: '03',
    pass: 2.6,
    title: 'LIGHTING',
    genre: 'Competitive shooter',
    era: 'Hackathons',
    difficulty: 3,
    hook: 'Forty-eight hours, timer running, ship anyway.',
    summary: 'Short clock, real judges, no room to polish.',
    bg: 'radar',
    detect: 'hackathons · class: timed-build · conf 0.93',
    intro:
      'Hackathons are where the contrast comes from. A fixed clock strips out everything that isn’t the idea, and you find out fast whether what you were building was ever the point.',
    stats: [
      ['EVENTS', 'ASU AIR Spark · Hack Hydra'],
      ['FORMAT', '48 hours / 9 days'],
      ['ROLE', 'Build + submit'],
      ['STRATEGY', 'thin tracks, verifiable results'],
    ],
    blocks: [
      {
        h: 'How I pick a track',
        p: 'I look for fields with thin competition, results a judge can verify objectively, and a rubric I can actually aim at — over flashier tracks that draw a crowd. Then I do the research before committing: track analysis, who else is likely in it, where the data comes from. The build starts after that, not before.',
      },
    ],
    unlock: 'CONTRAST — shadows land, and the drawing gets its depth.',
  },
  {
    slug: 'final',
    n: '04',
    pass: 3,
    title: 'FINAL FRAME',
    genre: 'Still rendering',
    era: 'Now',
    difficulty: 4,
    hook: 'The frame in progress — and the one that pays.',
    summary: 'Running the software side at HydraWav3.',
    bg: 'agents',
    detect: 'HydraWav3 · class: current-role · conf 0.99',
    intro:
      'Software developer at HydraWav3, working remotely from Tempe. My scope covers most of the software side: leading development, the backend pipeline, IT infrastructure, coordinating with the other teams and collecting their updates, and planning what ships next.',
    stats: [
      ['ROLE', 'Software Developer'],
      ['COMPANY', 'HydraWav3 · Flagstaff, AZ'],
      ['MODE', 'Remote · ~20 hrs/week'],
      ['TERM', 'Aug – Dec 2026'],
    ],
    blocks: [
      {
        h: 'The current build — Wava',
        p: 'Rebuilding the company assistant from one model doing everything into three specialised agents over a shared graph memory. Understanding works out what was actually asked. Reasoning decides what to do about it. Communication handles how it comes back. The graph is what they all read and write, so context stops living inside a single conversation.',
      },
      {
        h: 'Why split it up',
        p: 'A single prompt doing understanding, reasoning and phrasing at once fails in ways you can’t isolate — you can’t tell which part went wrong, so you can’t fix it. Split them and each stage becomes testable on its own. It also buys model independence: any stage can be swapped for a different model without rewriting the others.',
      },
      {
        h: 'Beyond the assistant',
        p: 'Backend pipeline and IT infrastructure, plus the coordination work — pulling updates from the other teams, keeping the plan honest, and turning it into a schedule that survives contact with a semester.',
      },
    ],
    unlock: 'FULL COLOUR — the final frame. The portrait is finished.',
  },
];

export const COURSES = {
  current: [
    { code: 'CSE 576', name: 'Topics in Natural Language Processing', tier: 3 },
    { code: 'CSE 573', name: 'Semantic Web Mining', tier: 3 },
    { code: 'CSE 575', name: 'Statistical Machine Learning', tier: 3 },
    { code: 'CSE 584', name: 'Curricular Practical Training', tier: 3 },
  ],
  done: [
    { code: 'CSE 507', name: 'Image Processing & Analysis', tier: 1 },
    { code: 'CSE 598', name: 'Perception in Robotics', tier: 1 },
    { code: 'CSE 574', name: 'Planning & Learning Methods in AI', tier: 2 },
    { code: 'CSE 579', name: 'Knowledge Representation', tier: 2 },
    { code: 'CSE 512', name: 'Distributed Database Systems', tier: 2 },
    { code: 'CSE 564', name: 'Software Design', tier: 1 },
  ],
};

export const TIERS = {
  1: 'Perception — getting structure out of raw signal',
  2: 'Reasoning — deciding what to do with it',
  3: 'Language & scale — current semester',
};

export const HACKATHONS = [
  {
    name: 'ASU AIR Spark Challenge',
    when: 'Sep 2–4, 2026',
    clock: '48:00:00',
    team: 'Team Rice Matters — India, Korea, Vietnam, Arizona',
    objective: 'Security and agentic AI',
    what:
      'ASSAY: an OpenAI-compatible reverse proxy that sits between an agent and its tools. It gates every tool call, and when the agent claims it finished something, ASSAY checks that claim against the evidence in the trace instead of taking its word for it.',
    extra:
      'Paired with Pet Rice — an Electron desktop companion that reacts live to the proxy’s event stream, so you can watch an agent get caught.',
    feed: [
      'manav ▸ pushed proxy skeleton',
      'quan ▸ merged tool-gate',
      'juwon ▸ added evidence check',
      'mansi ▸ wired event stream',
      'manav ▸ shipped final build',
    ],
    tags: ['agent security', 'reverse proxy', 'Electron', 'OpenAI-compatible'],
    href: 'https://github.com/QuaanNguyen/rice-matters',
    linkLabel: 'QuaanNguyen/rice-matters',
  },
  {
    name: 'Hack Hydra',
    when: 'Nine days',
    clock: 'TRACK 02A',
    team: 'Solo',
    objective: 'Supply chain blast radius on HydraDB',
    what:
      'If one package in a dependency tree is compromised, what does it actually reach? I built the graph from freely available structured sources rather than an extraction pipeline — deps.dev, OSV.dev, the npm registry, ecosyste.ms and Libraries.io — then wrote five core queries against HydraDB to trace the radius, with a temporal view of how that radius moves as versions change.',
    extra:
      'HydraDB is AGPL-3.0, so it runs as a server rather than being forked into the project.',
    feed: [
      'graph ▸ nodes from deps.dev',
      'graph ▸ advisories from OSV.dev',
      'query ▸ blast radius v1',
      'query ▸ temporal diff',
    ],
    tags: ['graph database', 'supply chain', 'Rust', 'HydraDB'],
  },
];

export const MARGIN = [
  {
    slug: 'nova',
    name: 'NOVA',
    tag: 'always-on voice agent',
    line: 'A wake-word assistant that lives on my laptop, not on someone’s server.',
    what:
      'NOVA listens for its name and then does whatever was asked — open-ended by design rather than a fixed feature list. Local-first is a hard requirement: nothing about me leaves the machine unless it genuinely has to. The voice runs through switchable speech backends so it sounds like a person talking rather than a synthesiser, and the whole thing is tuned to stay inside a modest RAM budget.',
    stack: ['Python', 'local LLM', 'Kokoro / Chatterbox TTS', 'Windows'],
    href: 'https://github.com/Manavpatel06/NOVA',
    linkLabel: 'Manavpatel06/NOVA',
    detect: 'NOVA · class: voice-agent · conf 0.97',
  },
  {
    slug: 'inkless',
    name: 'Inkless',
    tag: 'real-time meeting & class notes',
    line: 'Notes without picking up a pen, and without ever storing anyone’s audio.',
    what:
      'Audio is transcribed in a short in-memory buffer and never written to disk. What survives is the transcript and the distilled notes — and those expire on a schedule that matches what they are. Action items die at their deadline, class notes at the exam, meeting decisions last longer, and anything can be pinned. Laptop and phone stay in sync through an end-to-end encrypted store, so the notes are readable on either without being readable by the service.',
    stack: ['local transcription', 'E2E encrypted sync', 'Windows-first', 'iPhone next'],
    href: 'https://github.com/Manavpatel06/Inkless',
    linkLabel: 'Manavpatel06/Inkless',
    detect: 'Inkless · class: capture-tool · conf 0.94',
  },
];
