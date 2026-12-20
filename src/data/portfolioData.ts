export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github';
}

export interface PullRequestRecord {
  number: number;
  taskCode: string;
  title: string;
  state: 'OPEN' | 'MERGED' | 'CLOSED';
  date: string;
  files: string[];
  additions: number;
  deletions: number;
  url: string;
}

export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'PRODUCT' | 'AI_TOOLS' | 'ORIGINAL' | 'FOUNDATIONS' | 'CONTRIBUTIONS' | 'FORK';
  accent: 'cobalt' | 'vermilion' | 'ink';
  year: string;
  statusLabel: string;
  summary: string;
  whatItDoes: string;
  whyBuilt: string;
  contribution: string;
  implementationNotes: string[];
  stack: string[];
  links: ProjectLink[];
  certificateImage?: string;
  featured: boolean;
  layoutVariant: 'hero-spread' | 'split-visual' | 'horizontal-band' | 'compact-card';
}

export interface ForkRecord {
  id: string;
  index: string;
  name: string;
  language: string;
  focus: string;
  description: string;
  url: string;
}

export interface SkillItem {
  name: string;
  stage: 'Building' | 'Practicing' | 'Learning' | 'Exploring';
  context: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent: 'cobalt' | 'vermilion' | 'ink';
  items: SkillItem[];
}

export interface LabEntry {
  id: string;
  code: string;
  title: string;
  domain: string;
  status: 'ACTIVE' | 'ONGOING' | 'STUDY';
  description: string;
  artifacts: string[];
}

export const PROFILE = {
  name: 'Ayush Raj',
  initials: 'AR',
  monogram: 'AR·V2',
  edition: 'EDITION 02 / 2026',
  roleLine: 'Software Developer — AI/ML, Full-Stack Systems & Secure Identity',
  degree: 'B.Tech — Computer Science',
  institution: 'Newton School of Technology',
  year: '1st Year',
  specialization: 'Artificial Intelligence & Machine Learning',
  location: 'Bengaluru, Karnataka, India',
  timezone: 'Asia/Kolkata',
  email: 'ayush882244@gmail.com',
  phoneDisplay: '+91 8603638125',
  phoneHref: 'tel:+918603638125',
  githubUrl: 'https://github.com/ayush882244-crypto',
  githubHandle: 'ayush882244-crypto',
  linkedinUrl: 'https://www.linkedin.com/in/ayush-raj-b7b3522b4/',
  saathiUrl: 'https://saathi-8b9bc.web.app/',
  ethglobalUrl: 'https://ethglobal.com/showcase/newtons-lobby-d1rc8',
  ethglobalCertPath: `${import.meta.env.BASE_URL}assets/ethglobal-mumbai-2026.jpg`,
  llmPipelineUrl: `${import.meta.env.BASE_URL}demos/llm-pipeline/`,
  llmPlaygroundUrl: `${import.meta.env.BASE_URL}demos/llm-playground/`,
  resumePageUrl: `${import.meta.env.BASE_URL}resume/`,
  resumePdfUrl: `${import.meta.env.BASE_URL}resume/Ayush_Raj_Resume.pdf`,
  portraitPath: `${import.meta.env.BASE_URL}assets/ayush-portrait.jpg`,
  shortBio:
    'First-year Computer Science student specializing in AI & Machine Learning at Newton School of Technology, Bengaluru. Learning from first principles, shipping honest code in public, and exploring how software, AI, and thoughtful design solve real problems.',
  aboutLead:
    'I am building from the ground up — pairing foundational computer science with a strong interest in AI systems, full-stack products, and sharp digital interfaces.',
  aboutParagraphs: [
    'My academic focus is a B.Tech in Computer Science (AI & ML specialization) at Newton School of Technology in Bengaluru. Outside lectures, I treat GitHub as an open lab notebook: publishing small Python utilities, documenting systems fundamentals across nine missions, and practicing collaborative workflows through open-source forks.',
    'My long-term engineering curiosity centers on multi-agent AI workflows, full-stack web and mobile architectures, and verifiable, user-centric identity systems. I would rather ship something small, working, and clearly explained than exaggerate what I have not built yet.',
  ],
} as const;

export const NAV_SECTIONS = [
  { id: 'hero', number: '01', label: 'Index' },
  { id: 'about', number: '02', label: 'About' },
  { id: 'work', number: '03', label: 'Work' },
  { id: 'skills', number: '04', label: 'Stack' },
  { id: 'lab', number: '05', label: 'Lab' },
  { id: 'contact', number: '06', label: 'Contact' },
] as const;

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Foundations before hype',
    body: 'Before jumping blindly into complex frameworks, I document how computers, terminals, processes, memory, binary/UTF-8, Git, and DNS actually work.',
  },
  {
    index: '02',
    title: 'Honest public progress',
    body: 'Every repository on my GitHub separates original work from coursework and community forks. Real growth comes from verifiable commits, not inflated claims.',
  },
  {
    index: '03',
    title: 'Useful over decorative',
    body: 'From civic issue reporting in SAATHI to clean Python image/QR tooling, I want the technology I explore to clarify daily friction for real people.',
  },
] as const;

export const FEATURED_PROJECTS: ProjectCase[] = [
  {
    id: 'saathi',
    index: '01',
    title: 'SAATHI (साथी)',
    subtitle: 'AI-Powered Societal Problem Solving Platform',
    category: 'PRODUCT',
    accent: 'cobalt',
    year: '2026',
    statusLabel: 'LIVE WEB APP',
    summary:
      'A civic-tech web platform built to simplify reporting community concerns — from damaged roads and broken streetlights to sanitation and local infrastructure.',
    whatItDoes:
      'SAATHI provides an accessible web entry point for citizens to report everyday civic and infrastructure issues (roads, streetlights, sanitation) and frames them within an AI-assisted societal problem-solving workflow.',
    whyBuilt:
      'Everyday civic issues often stall because reporting flows feel opaque or fragmented. SAATHI explores how clear web UX paired with AI-powered organization can reduce the friction of surfacing community problems.',
    contribution:
      'Featured primary technical project on Ayush Raj’s resume and deployed publicly on Firebase Hosting. (Built as a focused civic-tech platform exploration; no unverified user counts or impact claims are listed here.)',
    implementationNotes: [
      'Deployed live on Firebase Hosting (saathi-8b9bc.web.app) with Next.js App Router bundle architecture.',
      'Designed around crisp light-surface readability and fast civic concern reporting.',
      'Metadata and page structure explicitly target community categories: roads, streetlights, sanitation, and civic infrastructure.',
    ],
    stack: ['Next.js', 'React', 'Firebase Hosting', 'Tailwind CSS', 'AI Workflow Concept'],
    links: [
      { label: 'Visit Live Platform', url: 'https://saathi-8b9bc.web.app/', kind: 'live' },
    ],
    featured: true,
    layoutVariant: 'hero-spread',
  },
  {
    id: 'newtons-lobby',
    index: '02',
    title: "Newton's Lobby",
    subtitle: 'ETHGlobal Mumbai 2026 Official Hackathon Submission',
    category: 'PRODUCT',
    accent: 'ink',
    year: '2026',
    statusLabel: 'ETHGLOBAL MUMBAI',
    summary:
      'Official ETHGlobal Mumbai submission (Nov 5–7, 2026): decentralized infrastructure bridging physical locations and the digital economy. Verified by an official ETHGlobal Certificate of Participation signed by co-founder Kartik Talwar.',
    whatItDoes:
      "Newton's Lobby explores decentralized infrastructure connecting real-world physical locations with the digital economy, submitted publicly during the ETHGlobal Mumbai hackathon.",
    whyBuilt:
      'Built during the 3-day ETHGlobal Mumbai event (coding, workshops, keynotes, and talks) to push beyond classroom projects and ship a verifiable decentralized systems prototype under hackathon constraints.',
    contribution:
      "Named participant on the official ETHGlobal Mumbai Certificate of Participation submitted with the project \"Newton's Lobby\" (no unverified prize wins or solo-authorship claims added beyond the official certificate and showcase record).",
    implementationNotes: [
      'Event: ETHGlobal Mumbai — November 5 to November 7, 2026.',
      'Official showcase record live at ethglobal.com/showcase/newtons-lobby-d1rc8.',
      'Certificate signed by Kartik Talwar, Co-founder, ETHGlobal (previewable at full resolution directly from the portfolio).',
      'Aligned with Ayush’s stated interest in decentralized identity and verifiable user-centric systems.',
    ],
    stack: ['ETHGlobal Mumbai', 'Decentralized Infrastructure', 'Secure Identity Concepts', 'Hackathon Build'],
    links: [
      { label: 'ETHGlobal Showcase', url: 'https://ethglobal.com/showcase/newtons-lobby-d1rc8', kind: 'live' },
    ],
    certificateImage: `${import.meta.env.BASE_URL}assets/ethglobal-mumbai-2026.jpg`,
    featured: true,
    layoutVariant: 'split-visual',
  },
  {
    id: 'llm-pipeline',
    index: '03',
    title: 'LLM Pipeline Explorer',
    subtitle: 'Interactive Tokenizer & 3D Embeddings Visualizer',
    category: 'AI_TOOLS',
    accent: 'cobalt',
    year: '2026',
    statusLabel: 'LIVE DEMO',
    summary:
      'A standalone single-file web visualizer breaking down how LLMs convert raw text into tokens and plot semantic relationships as interactive 3D embeddings with closest-pair inspection.',
    whatItDoes:
      'Combines an interactive Tokenizer (Part 1) with an interactive 3D Embeddings Explorer powered by Plotly (Part 2) and a Closest Pairs view to inspect semantic similarity directly in the browser.',
    whyBuilt:
      'Built while studying AI & ML fundamentals to make abstract concepts like tokenization, vector representations, and semantic proximity tangible and explorable without installing a backend.',
    contribution:
      'Single-file HTML/CSS/JS interactive visualizer (44 KB) bundled directly inside Portfolio V2 so visitors can run it live without local file:// links.',
    implementationNotes: [
      'Part 1: Interactive Tokenizer card breaking down input text visually.',
      'Part 2: 3D Plotly vector space (plotly-4.3.0.min.js) with Closest Pairs similarity breakdown.',
      'Zero build step or server required — runs 100% client-side in the browser.',
    ],
    stack: ['HTML / CSS / JS', 'Plotly 3D', 'Tokenization', 'Embeddings'],
    links: [
      { label: 'Launch Live Demo', url: `${import.meta.env.BASE_URL}demos/llm-pipeline/`, kind: 'live' },
      { label: 'GitHub Repo', url: 'https://github.com/ayush882244-crypto/llm-pipeline-explorer', kind: 'github' },
      { label: 'PR #1', url: 'https://github.com/ayush882244-crypto/llm-pipeline-explorer/pull/1', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'compact-card',
  },
  {
    id: 'llm-playground',
    index: '04',
    title: 'LLM Playground',
    subtitle: 'Client-Side Groq API Workbench & Code Generator',
    category: 'AI_TOOLS',
    accent: 'vermilion',
    year: '2026',
    statusLabel: 'LIVE DEMO',
    summary:
      'A dark-theme three-column browser workbench for experimenting with Groq-hosted LLMs — featuring model capability routing, prompt analysis, speed & token metrics, and instant curl/Python code export.',
    whatItDoes:
      'Lets developers paste their own Groq API key (kept only in browser sessionStorage and sent straight to api.groq.com), test multi-turn prompts across models (including openai/gpt-oss-120b and 20b), inspect prompt analysis, latency speed, and token usage, and copy ready-to-run curl or Python snippets.',
    whyBuilt:
      'Built to explore real LLM inference parameters, latency/token trade-offs, and API code generation in a clean self-contained interface with zero backend key storage.',
    contribution:
      'Single-file HTML/CSS/JS interactive workbench (97 KB) bundled live inside Portfolio V2. Contains zero hardcoded API keys — exported snippets safely reference $GROQ_API_KEY / os.environ["GROQ_API_KEY"].',
    implementationNotes: [
      'Three-column dark workspace with Prompt analysis, Speed, and Token usage insight panels.',
      'Model capability map handles reasoning and web-search flags per model (e.g., openai/gpt-oss-120b, openai/gpt-oss-20b).',
      'Built-in View code modal generates sanitized curl and Python (OpenAI SDK + Groq base URL) snippets.',
    ],
    stack: ['HTML / CSS / JS', 'Groq API', 'Prompt Engineering', 'Token Metrics', 'Python / curl'],
    links: [
      { label: 'Launch Live Demo', url: `${import.meta.env.BASE_URL}demos/llm-playground/`, kind: 'live' },
      { label: 'GitHub Repo', url: 'https://github.com/ayush882244-crypto/llm-playground', kind: 'github' },
      { label: 'PR #1', url: 'https://github.com/ayush882244-crypto/llm-playground/pull/1', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'compact-card',
  },
  {
    id: 'ayush-8092',
    index: '05',
    title: 'Ayush-8092',
    subtitle: 'Modular Visual Python & QR Toolkit',
    category: 'ORIGINAL',
    accent: 'vermilion',
    year: '2026',
    statusLabel: 'ORIGINAL REPO',
    summary:
      'An original Python toolkit created for Worksheet 13B that programmatically generates raster graphics, scannable repository QR codes, captioned composites, and Turtle vector drawings.',
    whatItDoes:
      'Splits image generation into standalone composable scripts (v0_1_pillow.py, v0_2_qrcode.py, v0_3_combined.py) plus a unified runner (run_all.py) and an interactive homework_turtle.py window.',
    whyBuilt:
      'To move past pure text console exercises and learn how Python interacts with external imaging libraries, virtual environments, file paths, and programmatic visual output.',
    contribution:
      'Sole author. Wrote all modular scripts, documented macOS virtual environment setup, pinned dependencies in requirements.txt, and handled working-directory-safe output paths.',
    implementationNotes: [
      'Resolves output file paths relative to the script directory so artifacts save cleanly regardless of caller cwd.',
      'Uses qrcode with Pillow backing to encode a direct scannable link back to the GitHub repository.',
      'Includes clear documentation of limitations (headless display constraint for turtle).',
    ],
    stack: ['Python 3.9+', 'Pillow', 'qrcode', 'Turtle Graphics', 'venv'],
    links: [
      { label: 'Source on GitHub', url: 'https://github.com/ayush882244-crypto/Ayush-8092', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'split-visual',
  },
  {
    id: 'digital-detective-8092',
    index: '06',
    title: 'Digital Detective',
    subtitle: '9-Mission CS Systems Field Log & Number Converters (digital-detective-8092)',
    category: 'FOUNDATIONS',
    accent: 'ink',
    year: '2026',
    statusLabel: '9 / 9 COMPLETE',
    summary:
      'Complete nine-mission CS foundations repository exploring IPOS hardware, CLI pipes, OS processes & permissions, compilers vs interpreters, Git branching, networking, and custom Python & Bash binary/hex converters.',
    whatItDoes:
      'Documents missions 0 through 8 as completed modules alongside an evidence log, terminal practice folder, and two runnable CLI converters (number_converter.py and number_converter.sh) that convert positive decimal integers into binary and hexadecimal.',
    whyBuilt:
      'Built as a hands-on independent project to understand how computers, operating systems, terminals, number systems, version control, and networks actually behave underneath higher-level frameworks.',
    contribution:
      'Sole author. Completed all 9 mission READMEs, wrote the manual repeated-division Bash arithmetic converter with input validation plus the Python converter, and maintained clean commit history across November 2026.',
    implementationNotes: [
      'Bash converter (mission-05-numbers-data/number_converter.sh) validates positive whole numbers with regex, guards against octal parsing via 10#$number, and computes binary & hex manually via remainder loops.',
      'Python converter (mission-05-numbers-data/number_converter.py) provides a concise baseline check using bin() and hex().',
      'Organized across mission-00-github-workspace through mission-08, plus evidence/ and terminal-practice/ logs.',
      'Companion earlier draft archive also lives at coder_ayush-8092 on GitHub.',
    ],
    stack: ['Shell / Bash', 'Python', 'CLI & Pipes', 'Git & GitHub', 'Binary / Hex', 'OS & Networking'],
    links: [
      { label: 'digital-detective-8092', url: 'https://github.com/ayush882244-crypto/digital-detective-8092', kind: 'github' },
      { label: 'Companion Repo (coder_ayush-8092)', url: 'https://github.com/ayush882244-crypto/coder_ayush-8092', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'horizontal-band',
  },
  {
    id: 'exercism-go-prs',
    index: '07',
    title: 'System & AI — Go PRs',
    subtitle: '5 Open Pull Requests to nst-org/exercism-go (Track S250)',
    category: 'CONTRIBUTIONS',
    accent: 'cobalt',
    year: '2026',
    statusLabel: '5 OPEN PRS',
    summary:
      'Five verified pull requests authored by ayush882244-crypto for the System & AI course track — spanning Go concept docs, test-case descriptions, edge-case documentation, and verification write-ups.',
    whatItDoes:
      'Documents technical explanations, fixes Go slice concept examples, records zero-input edge cases, and clarifies Diamond practice exercise test descriptions inside the shared nst-org/exercism-go repository.',
    whyBuilt:
      'Created as part of the S250 System & AI assignment (tasks F1-0069 through F5-0069) to practice real upstream open-source collaboration: reading Go code/docs, scoping focused diffs, and opening clean pull requests.',
    contribution:
      'Authored all 5 PRs (#35, #37, #38, #40, #41) from the ayush882244-crypto fork totaling +208 / −5 lines across 7 file edits in Go test files, concept docs, and S250 task logs. All 5 are currently open awaiting maintainer review.',
    implementationNotes: [
      'F1-0069 (PR #38): Frequency counter explanation in work/S250/F1-0069.md (+34 / −0).',
      'F2-0069 (PR #35): Verification task documentation in work/S250/F2-0069.md (+55 / −0).',
      'F3-0069 (PR #37): Zero-input edge-case note in work/S250/F3-0069.md (+36 / −0).',
      'F4-0069 (PR #40): Fixed slice examples in concepts/slices/about.md & F4-0069.md (+54 / −4).',
      'F5-0069 (PR #41): Improved description in exercises/practice/diamond/cases_test.go & F5-0069.md (+29 / −1).',
    ],
    stack: ['Go', 'Git & GitHub PRs', 'Technical Writing', 'Test Cases', 'Open Source'],
    links: [
      { label: 'S_and_AI_project_1 Repo', url: 'https://github.com/ayush882244-crypto/S_and_AI_project_1', kind: 'github' },
      { label: 'PR #38 (F1)', url: 'https://github.com/nst-org/exercism-go/pull/38', kind: 'github' },
      { label: 'PR #35 (F2)', url: 'https://github.com/nst-org/exercism-go/pull/35', kind: 'github' },
      { label: 'PR #37 (F3)', url: 'https://github.com/nst-org/exercism-go/pull/37', kind: 'github' },
      { label: 'PR #40 (F4)', url: 'https://github.com/nst-org/exercism-go/pull/40', kind: 'github' },
      { label: 'PR #41 (F5)', url: 'https://github.com/nst-org/exercism-go/pull/41', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'horizontal-band',
  },
  {
    id: 'number-guessing-game',
    index: '08',
    title: 'Number Guessing Game',
    subtitle: 'First Public Python Build',
    category: 'ORIGINAL',
    accent: 'vermilion',
    year: '2026',
    statusLabel: 'ORIGINAL REPO',
    summary:
      'My first original public repository on GitHub — a clean command-line Python game built around user input handling, branching logic, and iterative loops.',
    whatItDoes:
      'Runs an interactive terminal guessing loop that compares user guesses against a target value and guides the player toward the answer using clear conditional feedback.',
    whyBuilt:
      'Every engineering path needs a first shipped public commit. This repo marked the shift from reading syntax to publishing readable, working code openly.',
    contribution:
      'Sole author — designed, wrote, and published the repository from scratch.',
    implementationNotes: [
      'Core Python fundamentals: input parsing, comparison conditionals, and loop control flow.',
      'Kept intentionally minimal and easy to read for beginners exploring Python CLI programs.',
    ],
    stack: ['Python', 'CLI', 'Control Flow'],
    links: [
      { label: 'View Repository', url: 'https://github.com/ayush882244-crypto/number-guessing-game', kind: 'github' },
    ],
    featured: true,
    layoutVariant: 'compact-card',
  },
];

export const SYSTEM_AI_PRS: PullRequestRecord[] = [
  {
    number: 38,
    taskCode: 'F1-0069',
    title: 'Complete F1-0069 frequency counter explanation',
    state: 'OPEN',
    date: '2026-12-19',
    files: ['work/S250/F1-0069.md'],
    additions: 34,
    deletions: 0,
    url: 'https://github.com/nst-org/exercism-go/pull/38',
  },
  {
    number: 35,
    taskCode: 'F2-0069',
    title: 'Complete F2-0069 verification task',
    state: 'OPEN',
    date: '2026-12-19',
    files: ['work/S250/F2-0069.md'],
    additions: 55,
    deletions: 0,
    url: 'https://github.com/nst-org/exercism-go/pull/35',
  },
  {
    number: 37,
    taskCode: 'F3-0069',
    title: 'F3-0069: Document zero input edge case',
    state: 'OPEN',
    date: '2026-12-19',
    files: ['work/S250/F3-0069.md'],
    additions: 36,
    deletions: 0,
    url: 'https://github.com/nst-org/exercism-go/pull/37',
  },
  {
    number: 40,
    taskCode: 'F4-0069',
    title: 'F4-0069: Fix slice examples',
    state: 'OPEN',
    date: '2026-12-20',
    files: ['concepts/slices/about.md', 'work/S250/F4-0069.md'],
    additions: 54,
    deletions: 4,
    url: 'https://github.com/nst-org/exercism-go/pull/40',
  },
  {
    number: 41,
    taskCode: 'F5-0069',
    title: 'F5-0069: Improve diamond test case description',
    state: 'OPEN',
    date: '2026-12-20',
    files: ['exercises/practice/diamond/cases_test.go', 'work/S250/F5-0069.md'],
    additions: 29,
    deletions: 1,
    url: 'https://github.com/nst-org/exercism-go/pull/41',
  },
];

export const OPEN_SOURCE_FORKS: ForkRecord[] = [
  {
    id: 'exercism-go',
    index: 'F1',
    name: 'exercism-go',
    language: 'Go',
    focus: 'System & AI (S250)',
    description: 'Fork of nst-org/exercism-go backing 5 open pull requests (#35, #37, #38, #40, #41) covering Go docs, slices, test descriptions, and verification logs.',
    url: 'https://github.com/ayush882244-crypto/exercism-go',
  },
  {
    id: 'vibe-engineering',
    index: 'F2',
    name: 'vibe-engineering',
    language: 'Workflow',
    focus: 'AI-assisted discipline',
    description: 'Fork studying structured AI-assisted engineering workflows — research, quality gates, testing, gap analysis, and deployment checklists.',
    url: 'https://github.com/ayush882244-crypto/vibe-engineering',
  },
  {
    id: 'workbook',
    index: 'F3',
    name: 'workbook',
    language: 'Git / PR',
    focus: 'Open-source onboarding',
    description: 'Milestone 1 fork of the DevForge 10 PR Journey focused on practicing clean branch, commit, and pull-request mechanics.',
    url: 'https://github.com/ayush882244-crypto/workbook',
  },
  {
    id: 'dev-sena',
    index: 'F4',
    name: 'dev-sena',
    language: 'Community',
    focus: 'Collaborative practice',
    description: 'Community repository fork used for small collaborative contributions and learning alongside fellow student developers.',
    url: 'https://github.com/ayush882244-crypto/dev-sena',
  },
];

export const DIGITAL_DETECTIVE_MISSIONS = [
  { code: 'M00', label: 'Workspace' },
  { code: 'M01', label: 'Computer' },
  { code: 'M02', label: 'CLI & Pkg' },
  { code: 'M03', label: 'OS & Perms' },
  { code: 'M04', label: 'Compilers' },
  { code: 'M05', label: 'Bin / Hex' },
  { code: 'M06', label: 'Git & PRs' },
  { code: 'M07', label: 'Networks' },
  { code: 'M08', label: 'Review' },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    tagline: 'Core syntax practiced through coursework, CLI builds, and structured tracks.',
    accent: 'cobalt',
    items: [
      { name: 'Python', stage: 'Building', context: 'CLI logic, Pillow graphics, QR generation, Turtle geometry, coursework' },
      { name: 'HTML & CSS', stage: 'Building', context: 'Semantic layouts, responsive editorial design, personal portfolio builds' },
      { name: 'Go', stage: 'Learning', context: 'Active practice & 5 open PRs (#35, #37, #38, #40, #41) to nst-org/exercism-go' },
      { name: 'Shell / Bash', stage: 'Practicing', context: 'CLI pipes, permissions, arithmetic loops & number_converter.sh in digital-detective-8092' },
      { name: 'JavaScript / TypeScript', stage: 'Exploring', context: 'Browser-based LLM Pipeline Explorer, LLM Playground (Groq API), and Portfolio V2' },
    ],
  },
  {
    id: 'systems',
    index: '02',
    title: 'Systems & Tooling',
    tagline: 'How code moves from a local editor to versioned, networked software.',
    accent: 'vermilion',
    items: [
      { name: 'Git & GitHub', stage: 'Practicing', context: 'Commits, branching, forks, and 5 scoped upstream PRs on nst-org/exercism-go' },
      { name: 'OS & Process Basics', stage: 'Practicing', context: 'IPOS model, program execution flow, process management notes' },
      { name: 'Data Representation', stage: 'Practicing', context: 'Binary, decimal, hexadecimal conversions, ASCII & UTF-8 encoding' },
      { name: 'Networking & DNS', stage: 'Learning', context: 'Fundamentals of how domains resolve and requests travel' },
      { name: 'Python venv & Packages', stage: 'Building', context: 'Isolated environments, pip installs, requirements.txt hygiene' },
    ],
  },
  {
    id: 'directions',
    index: '03',
    title: 'AI & Product Domains',
    tagline: 'Where my B.Tech specialization and long-term engineering ambitions point.',
    accent: 'ink',
    items: [
      { name: 'AI & Machine Learning', stage: 'Learning', context: '1st-year B.Tech specialization, LLM Pipeline Explorer & Groq LLM Playground' },
      { name: 'Civic & Societal Web Apps', stage: 'Building', context: 'Live web experience with SAATHI community reporting platform' },
      { name: 'AI-Assisted Workflows', stage: 'Exploring', context: 'Studying quality gates, testing & structured review via vibe-engineering' },
      { name: 'Full-Stack Web & Mobile', stage: 'Exploring', context: 'Architecture patterns connecting UI, data storage, and live services' },
      { name: 'Secure Identity Systems', stage: 'Exploring', context: "ETHGlobal Mumbai 2026 submission (Newton's Lobby) & verifiable trust ecosystems" },
    ],
  },
];

export const LAB_ENTRIES: LabEntry[] = [
  {
    id: 'lab-ai',
    code: 'EXP·01',
    title: 'AI & ML Foundations',
    domain: 'B.Tech Specialization',
    status: 'ACTIVE',
    description:
      'Building the mathematical, Python, and systems groundwork behind my AI/ML specialization while studying how structured LLM workflows can assist real engineering.',
    artifacts: ['LLM Pipeline', 'LLM Playground', 'SAATHI AI Platform'],
  },
  {
    id: 'lab-visual-python',
    code: 'EXP·02',
    title: 'Programmatic Graphics & Creative Coding',
    domain: 'Visual Code',
    status: 'ACTIVE',
    description:
      'Turning scripts into visual artifacts — from Pillow image synthesis and QR encoding in Ayush-8092 to geometric Turtle drawings and this editorial CSS/SVG interface.',
    artifacts: ['Pillow + qrcode', 'Turtle Geometry', 'Swiss SVG Systems'],
  },
  {
    id: 'lab-systems',
    code: 'EXP·03',
    title: 'First-Principles Systems & Go',
    domain: 'Software Foundations',
    status: 'ONGOING',
    description:
      'Sharpening low-level clarity through the 9-mission Digital Detective log alongside hands-on Go language exercises in the forked Exercism track.',
    artifacts: ['coder_ayush-8092', 'S250 PR #35–#41', 'digital-detective-8092'],
  },
  {
    id: 'lab-oss',
    code: 'EXP·04',
    title: 'Open-Source & Product Craft',
    domain: 'Collaboration',
    status: 'STUDY',
    description:
      'Practicing clean PR hygiene, documentation, and collaborative habits via DevForge and community repos — while exploring editorial frontend design systems.',
    artifacts: ['workbook (10 PR)', 'dev-sena', 'Portfolio V2'],
  },
];
