// Everything the site says lives here. Edit copy without touching layout.

export const PROFILE = {
  name: 'Manav Patel',
  handle: 'manav.render()',
  role: 'Computer vision · machine learning · software',
  blurb:
    'M.S. Computer Science at Arizona State. Software developer at HydraWav3, working on AI and IT infrastructure and on sensing from Wi-Fi CSI signals. Before that: four years of detection models, a patent and three papers.',
  github: 'https://github.com/Manavpatel06',
  linkedin: 'https://www.linkedin.com/in/manav-patel-864629229',
  email: 'manavpatel0606@gmail.com',
  school_email: 'mnola361@asu.edu',
  resume: '/manav-patel-resume.pdf',
  location: 'Tempe, Arizona',
};

/**
 * Each pass is a level. `slug` is the route, `pass` is which portrait layer
 * it belongs to, `bg` picks the animated background sketch.
 */
export const PASSES = [
  {
    slug: 'wireframe',
    n: '01',
    pass: 1,
    title: 'WIREFRAME',
    genre: 'Retro / pixel',
    era: '2021 – 2025 · GRIET, Hyderabad',
    difficulty: 1,
    hook: 'A box that had to land on a face, or it was wrong.',
    summary: 'Where detection became the thread.',
    bg: 'mesh',
    detect: 'face_scanner · class: computer-vision · conf 0.91',
    intro:
      'B.Tech in Computer Science at Gokaraju Rangaraju Institute of Engineering and Technology, Hyderabad, from November 2021 to June 2025. The first thing I built that actually worked was a face and licence scanner. It was not good. But it was the first time a program I wrote had to be right about the physical world, and that turned out to be the part I kept chasing.',
    stats: [
      ['DEGREE', 'B.Tech · Computer Science'],
      ['SCHOOL', 'GRIET · Hyderabad'],
      ['YEARS', 'Nov 2021 – Jun 2025'],
      ['LAB', 'Advanced Academic Center'],
    ],
    blocks: [
      {
        h: 'The first build',
        p: 'Find the face in the frame, hold the lock while it moves, read the licence next to it. Easy to describe. Lighting moves, the subject turns, the box drifts off by forty pixels and stays there. There was no partial credit — either the box was on the face or it was not — and that is most of what I learned from it.',
      },
      {
        h: 'The lab years',
        p: 'From March 2023 to June 2025 I worked at GRIET’s Advanced Academic Center as a student researcher and mentor. That is where the detection work got serious: custom datasets, benchmark scripts, mAP and latency numbers that had to hold up in a paper. I mentored six-plus undergraduate teams through their own detection work, which is a faster way to find the holes in your own understanding than reading is.',
      },
      {
        h: 'What it set up',
        p: 'Everything since has the same shape. Take a noisy stream, decide what in it matters, act on that. Smart glasses deciding what is in front of someone who cannot see it. A note-taker deciding which sentence in an hour of talking was the commitment. A proxy deciding whether an agent really finished the job. Same problem in different clothes.',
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
    era: 'Aug 2025 – May 2027 · ASU',
    difficulty: 2,
    hook: 'A skill tree, inked in one node at a time.',
    summary: 'Coursework picked to stack, not scatter.',
    bg: 'constellation',
    detect: 'ASU · class: graduate-coursework · conf 0.95',
    intro:
      'M.S. Computer Science at Arizona State University, August 2025 to May 2027, coursework track. I picked courses that stack rather than scatter. Perception and image processing underneath, planning and knowledge representation in the middle, language and statistical learning on top.',
    stats: [
      ['PROGRAM', 'M.S. Computer Science'],
      ['SCHOOL', 'Arizona State University'],
      ['GPA', '3.89'],
      ['EXPECTED', 'May 2027'],
    ],
    blocks: [
      {
        h: 'How the tree is laid out',
        p: 'Perception first — image processing and robotics perception, the machinery for getting structure out of raw signal. Then reasoning: planning and learning methods, knowledge representation. Then scale and language: distributed databases, statistical machine learning, semantic web mining, natural language processing. Software design sits underneath all of it, because none of it ships without it.',
      },
      {
        h: 'The one that went furthest',
        p: 'Perception in Robotics turned into embodied question answering — a robot navigating an indoor space and answering questions about what it sees, using semantic scene graphs and vision-language models. The hard part was not recognition. It was getting the thing to know when it had seen enough to answer, instead of guessing confidently from half a room.',
      },
      {
        h: 'Coursework that feeds the work',
        p: 'Inkless is heading into the NLP course as a term project. Distilling an hour of talking into the four sentences that mattered is a real problem and the course is the right place to be rigorous about it. Curricular practical training ties the HydraWav3 role formally into the degree.',
      },
    ],
    unlock: 'THE STACK — perception underneath, reasoning in the middle, language on top.',
  },
  {
    slug: 'lighting',
    n: '03',
    pass: 2.6,
    title: 'LIGHTING',
    genre: 'Competitive shooter',
    era: 'Hackathons',
    difficulty: 3,
    hook: 'Fixed clock, real judges, no room to polish.',
    summary: 'Three wins, and the job that came out of one.',
    bg: 'radar',
    detect: 'hackathons · class: timed-build · conf 0.93',
    intro:
      'More than ten of these now, online and in person. A fixed clock strips out everything that is not the idea, and you find out fast whether what you were building was ever the point. Three ended in a win. One of those ended in a job.',
    stats: [
      ['ENTERED', '10+ events, online and in person'],
      ['WON', '3'],
      ['FORMAT', '48 hours to nine days'],
      ['STRATEGY', 'thin tracks, verifiable results'],
    ],
    blocks: [
      {
        h: 'How I pick a track',
        p: 'Thin competition, results a judge can check objectively, a rubric I can aim at. Not the flashy track everybody enters. Then research before committing — who else is likely in it, where the data comes from, what a working submission would even look like. The build starts after that, not before.',
      },
      {
        h: 'What the clock is actually for',
        p: 'A deadline you cannot negotiate with is the only reliable way I have found to tell a good idea from an idea I am attached to. You cut the second one at hour six, because there is no time to be precious about it.',
      },
    ],
    unlock: 'THE CLOCK — the habit of cutting an idea at hour six instead of hour forty.',
  },
  {
    slug: 'final',
    n: '04',
    pass: 3,
    title: 'FINAL FRAME',
    genre: 'Still rendering',
    era: 'Now · HydraWav3',
    difficulty: 4,
    hook: 'The frame in progress.',
    summary: 'Running the software side at HydraWav3.',
    bg: 'agents',
    detect: 'HydraWav3 · class: current-role · conf 0.99',
    intro:
      'Software developer at HydraWav3. I lead the software side: AI infrastructure, IT infrastructure, and research on sensing from Wi-Fi CSI signals. The specifics of what we are building belong to the company, so this page stays at the level of what I actually work on.',
    stats: [
      ['ROLE', 'Software Developer'],
      ['COMPANY', 'HydraWav3 LLC'],
      ['SCOPE', 'AI + IT infrastructure'],
      ['RESEARCH', 'Wi-Fi CSI sensing'],
    ],
    blocks: [
      {
        h: 'What I actually do',
        p: 'Three lanes. AI infrastructure — retrieval and evaluation machinery, and the discipline of not shipping a system whose failure modes you cannot name. IT infrastructure — deployment, environments, and everything that has to stay up whether or not anyone is thinking about it. And research on Wi-Fi CSI: what you can tell about a room from the way its radio signal is disturbed, without putting a camera in it.',
      },
      {
        h: 'Why the CSI work interests me',
        p: 'It is the same problem I have been circling since the face scanner, minus the image. A noisy signal, something real happening inside it, and the job of deciding which part of the noise is the thing. The sensor changed. The question did not.',
      },
      {
        h: 'The part I did not expect',
        p: 'The gap between writing code and owning software is bigger than I assumed. Writing code is a closed question: it runs or it does not. Ownership asks whether this still makes sense in six months, whether someone else can pick it up without me in the room, and whether it should have been built at all. That last one is the uncomfortable one, and nothing catches it — the thing compiles, ships and passes review, and you find out later from the quiet of nobody using it. I am early in that. I am spending more of my time on it now than on the first kind.',
      },
    ],
    unlock: 'THE SCOPE — leading the software side, and finding out what ownership costs.',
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

export const TOOLKIT = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript', 'C++', 'Java', 'SQL'],
  },
  {
    group: 'ML & AI',
    items: [
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'scikit-learn',
      'HF Transformers',
      'LangChain',
      'YOLOv5/v8',
      'RAG retrieval',
    ],
  },
  {
    group: 'Backend & infra',
    items: ['NestJS', 'FastAPI', 'Node.js', 'MongoDB', 'Docker', 'Git', 'Linux', 'CUDA', 'AWS'],
  },
];

export const TIERS = {
  1: 'Perception — getting structure out of raw signal',
  2: 'Reasoning — deciding what to do with it',
  3: 'Language & scale — current semester',
};

/**
 * `result: 'win'` puts an entry in the winners block at the top of pass 03;
 * anything else falls into the entered list below it.
 */
export const HACKATHONS = [
  {
    result: 'win',
    name: 'GlobeHack ’26',
    when: 'May 2026 · ASU',
    clock: 'GRAND PRIZE',
    team: 'Team NeuroMirage',
    objective: 'HydraWav3 track — 200+ participants',
    what:
      'Grand prize in the HydraWav3 track. This is the one that changed the year. I had spent the spring applying to computer vision internships and getting nowhere, and the team whose track we won made me an offer instead. I have been there ever since.',
    tags: ['grand prize', 'hardware + software', 'ASU', 'team of five'],
  },
  {
    result: 'win',
    name: 'DevHacks Season 2',
    when: '24 hours',
    clock: '3RD PLACE',
    team: 'With Tarunya Prasad, Parva Sheta and Samyukta',
    objective: 'Startup track',
    what:
      'Third place in the startup track with Lemmeno — a product for keeping long-distance friendships and family ties alive, built as a working MVP inside twenty-four hours. Most of the day went on deciding what the smallest honest version of the idea was, then pitching it.',
    tags: ['startup track', 'MVP in 24h', 'product design', 'pitching'],
  },
  {
    result: 'entered',
    name: 'ASU AIR Spark Challenge',
    when: 'Sep 2–4, 2026',
    clock: '48:00:00',
    team: 'Team Rice Matters — India, Korea, Vietnam, Arizona',
    objective: 'Security and agentic AI',
    what:
      'ASSAY: an OpenAI-compatible reverse proxy that sits between an agent and its tools. It gates every tool call, and when the agent claims it finished something, ASSAY checks that claim against the evidence in the trace instead of taking its word for it.',
    extra:
      'Paired with Pet Rice, an Electron desktop companion that reacts live to the proxy’s event stream, so you can watch an agent get caught.',
    tags: ['agent security', 'reverse proxy', 'Electron', 'OpenAI-compatible'],
    href: 'https://github.com/QuaanNguyen/rice-matters',
    linkLabel: 'QuaanNguyen/rice-matters',
  },
  {
    result: 'entered',
    name: 'Hack Hydra',
    when: 'Nine days',
    clock: 'TRACK 02A',
    team: 'Solo',
    objective: 'Supply chain blast radius on HydraDB',
    what:
      'If one package in a dependency tree is compromised, what does it actually reach. I built the graph from freely available structured sources rather than an extraction pipeline — deps.dev, OSV.dev, the npm registry, ecosyste.ms and Libraries.io — then wrote five core queries against HydraDB to trace the radius, with a temporal view of how that radius moves as versions change.',
    extra: 'HydraDB is AGPL-3.0, so it runs as a server rather than being forked into the project.',
    tags: ['graph database', 'supply chain', 'Rust', 'HydraDB'],
  },
];

/* ---------------- achievements ---------------- */

export const ACHIEVEMENTS = {
  patents: [
    {
      title: 'Smart Glasses for Visually Impaired Individuals',
      id: 'Application No. 202541000874',
      body:
        'The filing that came out of the Vision 2.0 work at the Advanced Academic Center — wearable real-time object detection for people who cannot see what is in front of them.',
    },
  ],
  papers: [
    {
      title: 'Sustainable Camera-Based Support for Visually Impaired People',
      venue: 'IKSEA’24',
      body:
        'The smart glasses system: detection models trained and evaluated across indoor and outdoor conditions, on custom benchmark datasets, measured on mAP, precision, recall and latency.',
    },
    {
      title: 'Advanced Road Sign Detection and Traffic Violation Monitoring',
      venue: 'ICIET’25',
      body:
        'A YOLO detection pipeline for road signs and violations, with comparative studies across architectures and augmentation strategies, and reproducible evaluation.',
    },
    {
      title: 'Patient Waiting Prediction using Optimized Machine Learning Algorithms',
      venue: 'ICIET’25',
      body:
        'Predicting how long a patient actually waits, using tuned and ensembled models rather than a single estimator.',
    },
  ],
  other: [
    {
      title: '3× hackathon winner',
      id: 'Grand prize at GlobeHack ’26 · 3rd place at DevHacks S2 · 10+ events entered',
      body:
        'The GlobeHack grand prize turned into the HydraWav3 offer. Track selection is most of it — thin field, objectively checkable result, a rubric I can aim at.',
    },
    {
      title: 'Student Researcher & Mentor',
      id: 'Advanced Academic Center, GRIET · Mar 2023 – Jun 2025',
      body:
        'Two years in the lab: standardised dataset collection, annotation and validation across three projects, prepared the code and experiment logs behind two of the papers and the patent, and mentored six-plus undergraduate teams.',
    },
  ],
};

/* ---------------- projects ---------------- */

const GH = 'https://github.com/Manavpatel06/';

export const PROJECTS = [
  {
    name: 'PaperClip',
    tag: 'research assistant',
    year: '2026',
    kind: 'systems',
    line: 'Finding papers is easy. Finding the four that matter is not.',
    what:
      'A research companion over a vector index of more than 50,000 documents, with Cohere embeddings and FAISS keeping retrieval under a second. It pulls live from ArXiv, Semantic Scholar, the Hugging Face Hub and GitHub, so a query comes back with papers, datasets, pretrained models and starter code rather than a list of links. Domain discovery, summarisation, a professor finder by university and topic, translation, and per-user history in SQLite.',
    stack: ['FastAPI', 'LangChain', 'Cohere Command R', 'FAISS', 'Docker'],
    href: GH + 'PaperClip',
  },
  {
    name: 'LLM-engineered reward functions',
    tag: 'reinforcement learning',
    year: '2026',
    kind: 'research',
    line: 'Let a language model write the reward, then check whether the agent cheated.',
    what:
      'Reward functions authored by an LLM, trained with PPO in Stable Baselines3 across CartPole-v1, LunarLander-v3 and MountainCar-v0, five seeds each. The generated rewards cut run-to-run variance by roughly 18% against the hand-written baselines. The more interesting result was a reward-hacking anomaly the cross-validation surfaced — an agent scoring well by exploiting the reward rather than solving the task.',
    stack: ['PyTorch', 'Stable Baselines3', 'Gymnasium', 'PPO'],
    href: GH + 'llm-reward-engineering-rl',
  },
  {
    name: 'Vision 2.0 — smart glasses',
    tag: 'assistive computer vision',
    year: '2024',
    kind: 'research',
    line: 'Wearable detection for people who cannot see what is in front of them.',
    what:
      'YOLOv8 trained on a curated set of more than 8,000 images, reaching mAP@0.5 of 0.84 with sub-50ms inference on edge hardware — the latency mattered more than the last point of accuracy, because a warning that arrives late is not a warning. Became a patent application and the IKSEA’24 paper.',
    stack: ['YOLOv8', 'PyTorch', 'OpenCV', 'edge inference'],
    badge: 'Patent + paper',
  },
  {
    name: 'Road sign & violation monitoring',
    tag: 'traffic vision',
    year: '2025',
    kind: 'research',
    line: 'Read the sign, then notice who ignored it.',
    what:
      'A YOLO pipeline for road sign recognition and traffic violation detection, built alongside a systematic comparison across model architectures and augmentation strategies, with evaluation reproducible enough to put statistical claims in a paper. Published at ICIET’25.',
    stack: ['YOLO', 'PyTorch', 'OpenCV'],
    badge: 'Paper',
  },
  {
    name: 'Embodied question answering',
    tag: 'robotics perception',
    year: '2026',
    kind: 'research',
    line: 'Teaching a robot to know when it has seen enough to answer.',
    what:
      'A course project for Perception in Robotics at ASU: a robot navigating an indoor environment and answering natural-language questions about it, over semantic scene graphs and vision-language models. Most of the work went into inference-time decisions about confidence — when to keep looking and when to commit to an answer.',
    stack: ['scene graphs', 'VLMs', 'Python'],
  },
  {
    name: 'Playback',
    tag: 'sports video analysis',
    year: '2025',
    kind: 'vision',
    line: 'Match footage in, tracked players and events out.',
    what:
      'YOLOv8 detection and tracking over sports footage, with FiftyOne for dataset inspection — which is where most of the time goes on a video project, since the failures are almost always in the data rather than the model.',
    stack: ['YOLOv8', 'FiftyOne', 'OpenCV'],
    href: GH + 'Playback',
  },
  {
    name: 'ShotWeaver',
    tag: 'generative imaging',
    year: '2026',
    kind: 'systems',
    line: 'A generation pipeline built like a production service, not a notebook.',
    what:
      'Bria FIBO generation wrapped in an HDR and ACES colour pipeline, exposed as twenty REST endpoints and shipped in Docker, so the thing can be called by something other than the person who wrote it.',
    stack: ['FastAPI', 'Bria FIBO', 'ACES / HDR', 'Docker'],
    href: GH + 'ShotWeaver',
  },
  {
    name: 'UNSAID',
    tag: 'language tool',
    year: '2025',
    kind: 'systems',
    line: 'What a message says versus what it is doing.',
    what:
      'A FastAPI and React app over Groq inference, fast enough that the reading happens while you type rather than after you submit.',
    stack: ['FastAPI', 'React', 'Groq'],
    href: GH + 'UNSAID',
  },
  {
    name: 'Secure Drone System',
    tag: 'multi-agent',
    year: '2024',
    kind: 'systems',
    line: 'Several drones, one plan, no trusted middle.',
    what:
      'A Java multi-agent system coordinating drones with security constraints on how they talk to each other. Written when I was still learning how much of distributed work is deciding what happens when a message never arrives.',
    stack: ['Java', 'multi-agent systems'],
    href: GH + 'Secure-Drone-System',
  },
  {
    name: 'Quest Narrative Designer',
    tag: 'games',
    year: '2025',
    kind: 'games',
    line: 'Branching quests that stay coherent after the third branch.',
    what:
      'A generator for game quest lines, built because the interesting failure in generated narrative is not grammar — it is a branch that quietly contradicts something the player was told twenty minutes ago.',
    stack: ['Python', 'LLM'],
    href: GH + 'Quest-Narrative-Designer',
  },
  {
    name: 'Echo of You',
    tag: 'hackathon build',
    year: '2025',
    kind: 'games',
    line: 'Written in under two hours, and it still runs.',
    what:
      'A generative p5.js piece made at a hackathon under a very short clock. Nothing about it is architecturally interesting. It is here because shipping something in two hours is its own skill and I would rather show it than pretend the polished projects are the whole story.',
    stack: ['p5.js', 'JavaScript'],
    href: GH + 'Echo-of-You',
  },
  {
    name: 'CityPoints',
    tag: 'civic data',
    year: '2024',
    kind: 'systems',
    line: 'City data that is only useful once it is on a map.',
    what: 'A tool for collecting and viewing city points of interest as spatial data rather than rows.',
    stack: ['Python', 'geospatial'],
    href: GH + 'CityPoints',
  },
  {
    name: 'IndySafe',
    tag: 'safety',
    year: '2024',
    kind: 'systems',
    line: 'A safety build from an early hackathon.',
    what: 'An early project on incident reporting and safety alerts. Rough, and left as it was.',
    stack: ['Python'],
    href: GH + 'IndySafe',
  },
  {
    name: 'Face & licence scanner',
    tag: 'the first one',
    year: '2022',
    kind: 'origin',
    line: 'The one that started it. Genuinely not good.',
    what:
      'Detect the face, read the licence beside it. The code is a mess and the accuracy was poor, but it is the first program I wrote that had to be right about something in the physical world, and every project below it on this list is downstream of it.',
    stack: ['Python', 'OpenCV'],
    href: GH + '-Face-and-license-scanner',
  },
];

export const PROJECT_GROUPS = [
  { key: 'research', label: 'Research & papers' },
  { key: 'vision', label: 'Computer vision' },
  { key: 'systems', label: 'Systems & tools' },
  { key: 'games', label: 'Games & short builds' },
  { key: 'origin', label: 'Where it started' },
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
    href: GH + 'NOVA',
    linkLabel: 'Manavpatel06/NOVA',
    detect: 'NOVA · class: voice-agent · conf 0.97',
  },
  {
    slug: 'inkless',
    name: 'Inkless',
    tag: 'real-time meeting & class notes',
    line: 'Notes without picking up a pen, and without ever storing anyone’s audio.',
    what:
      'Audio is transcribed in a short in-memory buffer and never written to disk. What survives is the transcript and the distilled notes, and those expire on a schedule that matches what they are. Action items die at their deadline, class notes at the exam, meeting decisions last longer, and anything can be pinned. Laptop and phone stay in sync through an end-to-end encrypted store, so the notes are readable on either without being readable by the service.',
    stack: ['local transcription', 'E2E encrypted sync', 'Windows-first', 'iPhone next'],
    href: GH + 'Inkless',
    linkLabel: 'Manavpatel06/Inkless',
    detect: 'Inkless · class: capture-tool · conf 0.94',
  },
];
