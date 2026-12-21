import heroCoderComputer from '../assets/images/hero_coder_computer_1797861540281.jpg';

export type ProjectId = 'codeface' | 'frame6' | 'reciperadar' | 'supplio';

export interface ProjectMetric {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  overview: string;
  metrics: ProjectMetric[];
  stack: string[];
  highlights: string[];
  githubUrl: string;
}

export interface PrincipleItem {
  numeral: string;
  title: string;
  body: string;
}

export interface MilestoneRow {
  label: string;
  title: string;
  description: string;
}

export const PROFILE = {
  firstName: 'Somu',
  lastName: 'Maity',
  fullName: 'Somu Maity',
  githubUsername: 'Somu5coder',
  githubUrl: 'https://github.com/Somu5coder',
  githubReposUrl: 'https://github.com/Somu5coder?tab=repositories',
  email: 'somumaity05@gmail.com',
  phone: '+91 8272986795',
  phoneHref: 'tel:+918272986795',
  location: 'Singur, West Bengal, India',
  roleLine: 'Software Developer · Full-Stack Engineer · BCA 2024–2027',
  heroLead:
    'I build full-stack web platforms, cross-platform Flutter apps, and clean database systems while pursuing my BCA at Marwadi University.',
  portraitUrl: heroCoderComputer,
  portraitCaptionLeft: 'Singur, West Bengal',
  portraitCaptionRight: 'BCA 2024–27',
  aboutLead: 'I’m Somu Maity, learning and shipping through practical projects.',
  aboutParagraphs: [
    'I am currently pursuing a Bachelor of Computer Applications (2024–2027) at Marwadi University after completing my schooling at Jogamaya Memorial Institute in Singur, West Bengal.',
    'My work spans PHP, TypeScript, React JS, Node JS, Dart/Flutter, and SQL. From real-time coding platforms like CodeFace to browser video studios like Frame6, recipe apps like RecipeRadar, and supply workflows like Supplio, I focus on clean architecture and thoughtful interfaces.',
  ],
  facts: [
    { label: 'Degree', value: 'Bachelor of Computer Applications' },
    { label: 'University', value: 'Marwadi University' },
    { label: 'Study Period', value: '2024–27', large: true },
    { label: 'Location', value: 'Singur, West Bengal' },
  ],
  socials: [
    { id: 'github', label: 'GitHub', handle: '@Somu5coder', href: 'https://github.com/Somu5coder' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Connect', href: 'https://www.linkedin.com' },
    { id: 'leetcode', label: 'LeetCode', handle: 'Practice', href: 'https://leetcode.com' },
    { id: 'phone', label: 'Phone', handle: '+91 8272986795', href: 'tel:+918272986795' },
  ],
};

export const TICKER_ITEMS = [
  'Full-Stack Engineering',
  'Web Development',
  'Flutter Apps',
  'PHP & TypeScript',
  'React & Node JS',
  'Databases & SQL',
  'Competitive Programming',
  'System Design',
  'Marwadi University',
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    numeral: 'i.',
    title: 'Learn through building',
    body: 'Turning coursework and curiosity into working web, mobile, and database applications.',
  },
  {
    numeral: 'ii.',
    title: 'Think across the stack',
    body: 'Comfort moving between clean interfaces, backend APIs, relational queries, and deployment.',
  },
  {
    numeral: 'iii.',
    title: 'Keep systems readable',
    body: 'Favoring straightforward architecture, resilient fallbacks, and maintainable code over hype.',
  },
];

export const ABOUT_TIMELINE: MilestoneRow[] = [
  {
    label: 'SkillMe · 1 Month',
    title: 'Flutter Developer Intern',
    description:
      'Built RecipeRadar from scratch during a 1-month remote internship using Dart, Flutter, and TheMealDB API.',
  },
  {
    label: '2024–2027',
    title: 'BCA Student · Marwadi University',
    description:
      'Pursuing Bachelor of Computer Applications with focus on software engineering, databases, and web technologies.',
  },
  {
    label: 'CISCE · ICSE & ISC',
    title: 'Jogamaya Memorial Institute',
    description:
      'Completed secondary and higher secondary schooling in Singur, West Bengal.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codeface',
    index: '01',
    title: 'CodeFace',
    kicker: 'Full-Stack Platform',
    summary:
      'A real-time coding practice, structured learning, and pair-programming platform built with zero external frameworks.',
    overview:
      'CodeFace pairs a lightweight Vanilla HTML, CSS, and JavaScript frontend with a PHP 8+ PDO backend supporting both SQLite and MySQL, packaged cleanly with Docker.',
    metrics: [
      { label: 'PHP 8+', detail: 'zero-framework backend' },
      { label: 'SQLite / MySQL', detail: 'PDO database layer' },
      { label: 'Docker', detail: 'container-ready deploy' },
    ],
    stack: ['PHP 8+', 'JavaScript', 'CSS3', 'MySQL', 'SQLite', 'Docker'],
    highlights: [
      'Real-time coding practice rooms and structured pair-programming workflows.',
      'Guided learning tracks connecting algorithmic drills with practical software building.',
      'Zero external framework overhead for fast loading and simple self-hosting.',
      'Containerized setup via Dockerfile ready for cloud deployment.',
    ],
    githubUrl: 'https://github.com/Somu5coder/CodeFace',
  },
  {
    id: 'frame6',
    index: '02',
    title: 'Frame6',
    kicker: 'Web Video Studio',
    summary:
      'A browser-based video editor and storyboard studio for pacing multi-scene timelines and exporting polished clips.',
    overview:
      'Built with TypeScript, React, Vite, Express, and Tailwind CSS, Frame6 gives creators a crisp dark-studio workspace for assembling scenes, previewing transitions, and exporting directly in the browser.',
    metrics: [
      { label: 'Storyboard', detail: 'multi-scene timeline' },
      { label: 'TypeScript', detail: 'React + Express stack' },
      { label: 'Direct Export', detail: 'browser-first workflow' },
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Express', 'Tailwind CSS'],
    highlights: [
      'Multi-scene storyboard composer with responsive timeline playback controls.',
      'Full-stack TypeScript architecture pairing an Express server with a Vite frontend.',
      'In-browser preview, pacing controls, and streamlined video export pipeline.',
    ],
    githubUrl: 'https://github.com/Somu5coder/Frame6',
  },
  {
    id: 'reciperadar',
    index: '03',
    title: 'RecipeRadar',
    kicker: 'SkillMe Internship · Mobile App',
    summary:
      'A cross-platform Flutter recipe discovery and meal-planning app featuring a 3D book opening intro and offline fallback.',
    overview:
      'Created during my 1-month Flutter Developer internship at SkillMe. RecipeRadar integrates live TheMealDB API discovery with offline resilience, a weekly planner, calorie calculator, dark mode, and 6-digit OTP sign-in.',
    metrics: [
      { label: 'Flutter & Dart', detail: 'cross-platform app' },
      { label: 'TheMealDB', detail: 'API + offline fallback' },
      { label: 'OTP Auth', detail: '6-digit secure sign-in' },
    ],
    stack: ['Dart', 'Flutter', 'TheMealDB API', 'Offline Fallback', 'Dark Mode'],
    highlights: [
      'Animated 3D Book of Recipes opening sequence right at launch.',
      'Live recipe discovery powered by TheMealDB API with automatic offline fallback.',
      'Integrated calorie calculator, activity history, and weekly meal planner.',
      'Dark mode support alongside email/password and 6-digit OTP authentication.',
    ],
    githubUrl: 'https://github.com/Somu5coder/ReceipeRadar',
  },
  {
    id: 'supplio',
    index: '04',
    title: 'Supplio',
    kicker: 'Supply & Operations',
    summary:
      'A full-stack supply management and inventory workflow platform designed for clear stock and order visibility.',
    overview:
      'Supplio organizes inventory records, supplier coordination, and order tracking inside a responsive dashboard built for day-to-day operational clarity.',
    metrics: [
      { label: 'Inventory', detail: 'centralized stock tracking' },
      { label: 'Orders', detail: 'supplier workflow view' },
      { label: 'Responsive', detail: 'full-stack dashboard' },
    ],
    stack: ['Full-Stack', 'JavaScript', 'TypeScript', 'Database', 'Responsive UI'],
    highlights: [
      'Centralized workspace for stock quantities, orders, and supplier details.',
      'Clean responsive layout structured for quick status scanning.',
      'Extensible backend designed around reliable relational data flows.',
    ],
    githubUrl: 'https://github.com/Somu5coder/supplio',
  },
];

export interface SkillEntry {
  name: string;
  note: string;
  featured?: boolean;
}

export interface SkillGroup {
  index: string;
  title: string;
  note: string;
  wide?: boolean;
  items: SkillEntry[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Languages',
    note: 'Core languages used across study and shipped projects.',
    wide: true,
    items: [
      { name: 'Python', note: 'Explored across academic and personal projects.', featured: true },
      { name: 'TypeScript', note: 'Powers Frame6 and Supplio for type-safe full-stack apps.', featured: true },
      { name: 'Java', note: 'Explored through programming coursework.' },
      { name: 'PHP 8+', note: 'Powers the zero-framework PDO backend of CodeFace.' },
      { name: 'Dart', note: 'Used with Flutter to build RecipeRadar during SkillMe internship.' },
      { name: 'C', note: 'Core programming logic and problem-solving fundamentals.' },
      { name: 'C#', note: 'Object-oriented programming explored in coursework.' },
    ],
  },
  {
    index: '02',
    title: 'Frontend & Web',
    note: 'Web interfaces and styling tools used across projects.',
    items: [
      { name: 'React', note: 'Component architecture powering Frame6 and this portfolio.' },
      { name: 'Tailwind CSS', note: 'Utility-first styling used in Frame6 and this portfolio.' },
      { name: 'JavaScript', note: 'Interactive UI logic across CodeFace and Supplio.' },
      { name: 'HTML', note: 'Semantic structure across CodeFace and web apps.' },
      { name: 'CSS3', note: 'Responsive layouts and custom visual systems in CodeFace.' },
    ],
  },
  {
    index: '03',
    title: 'Frameworks & Backend',
    note: 'Server runtimes and frameworks used to build APIs and web apps.',
    items: [
      { name: 'Express', note: 'Full-stack TypeScript backend server powering Frame6.' },
      { name: 'Node.js', note: 'JavaScript runtime powering web servers and build tooling.' },
      { name: 'Flask', note: 'Lightweight Python web framework explored in projects.' },
      { name: 'Laravel', note: 'Modern PHP framework explored for web architecture.' },
    ],
  },
  {
    index: '04',
    title: 'Application Development',
    note: 'Cross-platform and mobile app development tools.',
    items: [
      { name: 'Flutter', note: 'Built RecipeRadar with 3D book intro and offline mode at SkillMe.' },
      { name: 'Kotlin', note: 'Explored for native Android app development.' },
      { name: 'TheMealDB API', note: 'Live recipe discovery API with offline fallback in RecipeRadar.' },
    ],
  },
  {
    index: '05',
    title: 'Data',
    note: 'Relational storage and database layers used in projects.',
    items: [
      { name: 'MySQL', note: 'Structured relational persistence used in CodeFace.' },
      { name: 'SQLite3', note: 'Embedded local database storage in CodeFace and apps.' },
      { name: 'PDO', note: 'Unified PHP database access layer supporting SQLite and MySQL.' },
      { name: 'DBMS', note: 'Relational schema design, normalization, and SQL queries.' },
    ],
  },
  {
    index: '06',
    title: 'Tooling & Project Work',
    note: 'Build, container, and shipping workflow across all projects.',
    items: [
      { name: 'Docker', note: 'Containerized deployment setup powering CodeFace.' },
      { name: 'Vite', note: 'Fast frontend bundler and dev server used in Frame6.' },
      { name: 'Academic projects', note: 'Built while pursuing BCA at Marwadi University.' },
      { name: 'Personal projects', note: 'Shipped CodeFace, Frame6, RecipeRadar, and Supplio.' },
    ],
  },
];

export const CORE_FOCUS = [
  'Frontend',
  'Backend',
  'Application development',
  'Database management',
];
