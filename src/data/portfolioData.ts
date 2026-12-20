import heroAvatarImg from '../assets/images/hero_creative_avatar_1797779332372.jpg';
import aboutWorkspaceImg from '../assets/images/about_creative_portrait_1797779334433.jpg';
import eduModernCampusImg from '../assets/images/edu_modern_campus_1797779334761.jpg';
import eduHeritageArchImg from '../assets/images/edu_heritage_arch_1797779335324.jpg';
import repoCodeFaceImg from '../assets/images/repo_codeface_1797779736177.jpg';
import repoFrame6Img from '../assets/images/repo_frame6_1797779739752.jpg';
import repoRecipeRadarImg from '../assets/images/repo_reciperadar_1797779739313.jpg';
import repoSupplioImg from '../assets/images/repo_supplio_1797780215722.jpg';

export type SkillCategory = 'all' | 'data' | 'fullstack' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  focus: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  shortCode: string;
  period: string;
  status: string;
  image?: string;
  highlights: string;
}

export type ProjectCategory = 'all' | 'fullstack' | 'web' | 'mobile';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  stack: string[];
  features: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  side: 'left' | 'right';
  location: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  firstName: 'Somu',
  lastName: 'Maity',
  fullName: 'Somu Maity',
  tagline: 'Software Developer | Full-Stack Engineer | BCA Student',
  email: 'somumaity05@gmail.com',
  phone: '+91 8272986795',
  location: 'Singur, West Bengal, India',
  githubUrl: 'https://github.com/Somu5coder?tab=repositories',
  avatarUrl: heroAvatarImg,
  portraitUrl: aboutWorkspaceImg,
  contactIllustrationUrl: './assets/portfolio/contact_illustration.png',
  typingRoles: [
    'Full-Stack Engineering',
    'Web Development',
    'Flutter App Development',
    'Competitive Programming',
    'System Design',
  ],
  bio: "I am Somu Maity, a Software Developer and Full-Stack Engineer based in Singur, West Bengal, India. I am currently pursuing my Bachelor of Computer Application (2024 – 2027) at Marwadi University, after completing my schooling at Jogamaya Memorial Institute, Singur. I enjoy building practical, real-world web and mobile applications using PHP, TypeScript, React JS, Node JS, Dart/Flutter, and SQL. From real-time coding platforms like CodeFace to kinetic video editors like Frame6, cross-platform recipe apps like RecipeRadar, and supply tools like Supplio, I focus on clean architecture, smooth interfaces, and solving meaningful problems.",
  stats: [
    { value: '4', label: 'Featured GitHub Projects' },
    { value: '14', label: 'Core Technologies Practiced' },
    { value: 'BCA', label: 'Marwadi University' },
    { value: '2024–27', label: 'Bachelor of Computer Application' },
  ],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Somu5coder',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com',
    },
    {
      id: 'geeksforgeeks',
      label: 'GeeksforGeeks',
      href: 'https://www.geeksforgeeks.org',
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      href: 'https://www.hackerrank.com',
    },
    {
      id: 'codechef',
      label: 'CodeChef',
      href: 'https://www.codechef.com',
    },
  ],
};

export const SKILLS: SkillItem[] = [
  { id: 'python', name: 'Python', category: 'data', focus: 'Scripting & automation' },
  { id: 'numpy', name: 'NumPy', category: 'data', focus: 'Vectorized computation' },
  { id: 'pandas', name: 'Pandas', category: 'data', focus: 'Data wrangling & EDA' },
  { id: 'matplotlib', name: 'Matplotlib', category: 'data', focus: 'Statistical plotting' },
  { id: 'seaborn', name: 'Seaborn', category: 'data', focus: 'Visual data insights' },
  { id: 'jupyter', name: 'Jupyter Notebook', category: 'tools', focus: 'Interactive notebooks' },
  { id: 'colab', name: 'Google Colab', category: 'tools', focus: 'Cloud Python workspace' },
  { id: 'sql', name: 'SQL', category: 'data', focus: 'Relational querying' },
  { id: 'mongodb', name: 'MongoDB', category: 'fullstack', focus: 'Document data modeling' },
  { id: 'mysql', name: 'MySQL', category: 'fullstack', focus: 'Structured persistence' },
  { id: 'powerbi', name: 'Power BI', category: 'data', focus: 'BI reporting & DAX' },
  { id: 'tableau', name: 'Tableau', category: 'data', focus: 'Interactive dashboards' },
  { id: 'react', name: 'React JS', category: 'fullstack', focus: 'Component interfaces' },
  { id: 'nodejs', name: 'Node JS', category: 'fullstack', focus: 'Scalable API backends' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor Of Computer Application',
    institution: 'Marwadi University',
    shortCode: 'MU',
    period: '2024 - 2027',
    status: 'Pursuing',
    image: eduModernCampusImg,
    highlights: 'Studying software engineering, data structures, databases, web technologies, and full-stack application development at Marwadi University.',
  },
  {
    id: 'jmi',
    degree: 'Higher Secondary & Secondary Education',
    institution: 'Jogamaya Memorial Institute',
    shortCode: 'Singur, West Bengal',
    period: 'Completed',
    status: 'CISCE (ICSE & ISC)',
    image: eduHeritageArchImg,
    highlights: 'Completed schooling at Jogamaya Memorial Institute, Singur, Hooghly, building strong fundamentals in mathematics, computing, and structured problem solving.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codeface',
    title: 'CodeFace',
    category: 'fullstack',
    categoryLabel: 'PHP · Full-Stack Platform',
    year: '2026',
    shortDescription: 'Real-time coding practice, structured learning, and pair-programming platform built with zero frameworks.',
    fullDescription: 'CodeFace is a full-stack coding practice, structured learning, and real-time engineering collaboration platform built without external framework dependencies—using Vanilla HTML/CSS/JS on the frontend and PHP 8+ with PDO (SQLite & MySQL) on the backend, packaged cleanly with Docker.',
    stack: ['PHP 8+', 'JavaScript', 'CSS3', 'MySQL / SQLite', 'Docker'],
    features: [
      'Real-time coding practice and collaborative pair-programming workflows',
      'Structured learning paths bridging algorithm drills and software engineering',
      'Zero external framework overhead with clean PHP PDO database layer',
      'Containerized deployment ready via Dockerfile and Render configuration',
    ],
    image: repoCodeFaceImg,
    githubUrl: 'https://github.com/Somu5coder/CodeFace',
    liveUrl: 'https://github.com/Somu5coder/CodeFace',
    featured: true,
  },
  {
    id: 'frame6',
    title: 'Frame6',
    category: 'web',
    categoryLabel: 'TypeScript · Video Editor',
    year: '2026',
    shortDescription: 'Kinetic web video editor studio with multi-scene storyboards and browser export.',
    fullDescription: 'Frame6 is a modern browser-based video editor and kinetic studio built with TypeScript, React, Vite, and Express. Designed for arranging multi-scene storyboards, coordinating timeline playback and narration, and exporting polished clips straight from the browser.',
    stack: ['TypeScript', 'React', 'Vite', 'Express', 'Tailwind CSS'],
    features: [
      'Multi-scene storyboard composer with fluid timeline controls',
      'Full-stack TypeScript architecture with Express backend and Vite frontend',
      'In-browser video preview, scene pacing, and direct export workflow',
      'Clean responsive dark studio interface optimized for creative editing',
    ],
    image: repoFrame6Img,
    githubUrl: 'https://github.com/Somu5coder/Frame6',
    liveUrl: 'https://github.com/Somu5coder/Frame6',
  },
  {
    id: 'reciperadar',
    title: 'RecipeRadar',
    category: 'mobile',
    categoryLabel: 'Dart · Flutter App',
    year: '2026',
    shortDescription: 'Cross-platform Flutter recipe discovery & meal-planning app with 3D book opening animation.',
    fullDescription: 'RecipeRadar is a modern cross-platform Flutter app for discovering recipes and planning weekly meals. It pairs live TheMealDB API integration and automatic offline fallback with an animated 3D Book of Recipes intro, calorie calculator, dark mode, and secure OTP login.',
    stack: ['Dart', 'Flutter', 'TheMealDB API', 'Cross-Platform', 'Dark Mode'],
    features: [
      'Animated 3D Book of Recipes opening sequence right on launch',
      'Live recipe discovery via TheMealDB API with offline fallback support',
      'Built-in calorie calculator, activity history, and weekly meal planner',
      'Dark mode support alongside email/password and 6-digit OTP security',
    ],
    image: repoRecipeRadarImg,
    githubUrl: 'https://github.com/Somu5coder/ReceipeRadar',
    liveUrl: 'https://github.com/Somu5coder/ReceipeRadar',
  },
  {
    id: 'supplio',
    title: 'Supplio',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · Supply & Operations',
    year: '2026',
    shortDescription: 'Modern supply management and inventory workflow platform hosted on GitHub.',
    fullDescription: 'Supplio is a full-stack supply and operations platform designed to streamline stock tracking, supplier coordination, and order workflows through a clean, responsive dashboard experience.',
    stack: ['Full-Stack', 'JavaScript / TypeScript', 'Database', 'Responsive UI'],
    features: [
      'Centralized tracking for inventory, orders, and supplier workflows',
      'Clean responsive dashboard designed for quick operational visibility',
      'Structured backend architecture built for reliability and growth',
    ],
    image: repoSupplioImg,
    githubUrl: 'https://github.com/Somu5coder/supplio',
    liveUrl: 'https://github.com/Somu5coder/supplio',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'skillme',
    organization: 'SkillMe',
    role: 'Flutter Developer Intern',
    period: '1 Month Internship',
    side: 'left',
    location: 'Remote',
    summary: 'Completed a 1-month Flutter Developer internship where I designed and built RecipeRadar from scratch.',
    highlights: [
      'Developed RecipeRadar, a cross-platform Flutter & Dart recipe discovery and meal-planning application.',
      'Integrated live TheMealDB API fetching with automatic offline fallback, calorie calculator, and weekly planner.',
      'Crafted an animated 3D Book of Recipes intro, dark mode theme, activity history, and 6-digit OTP sign-in flow.',
    ],
  },
  {
    id: 'marwadi',
    organization: 'Marwadi University',
    role: 'BCA Student',
    period: '2024 - 2027',
    side: 'right',
    location: 'India',
    summary: 'I am a BCA student at Marwadi University, focused on computer science fundamentals and real-world software projects.',
    highlights: [
      'Studying Python, Databases, Data Analytics, Web Technologies, and System Design.',
      'Building practical applications including CodeFace, Frame6, RecipeRadar, and Supplio.',
      'Participating in hands-on coding labs emphasizing algorithmic thinking and clean software practices.',
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Full-Stack Engineering',
  'Software Development',
  'BCA Student',
  'Data Analytics',
  'Competitive Programming',
  'System Design',
  'Mentorship',
  'React & Node JS',
];
