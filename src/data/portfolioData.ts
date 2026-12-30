export interface ProjectItem {
  id: string;
  issue: string;
  title: string;
  subtitle: string;
  category: 'FULL-STACK' | 'AI / DATA';
  year: string;
  role: string;
  image: string;
  summary: string;
  story: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface StackCategory {
  code: string;
  name: string;
  description: string;
  items: {
    name: string;
    barcode: string;
    level: number;
    note: string;
  }[];
}

export interface EducationEntry {
  id: string;
  period: string;
  stamp: string;
  title: string;
  institution: string;
  location: string;
  score: string;
  highlights: string[];
}

export const DEVELOPER = {
  name: 'SHRIKANT DHOTRE',
  fullName: 'SHRIKANT YASHWANT DHOTRE',
  firstName: 'SHRIKANT',
  lastName: 'DHOTRE',
  role: 'FULL STACK DEVELOPER',
  location: 'VAIJAPUR, MAHARASHTRA, INDIA',
  shortLocation: 'VAIJAPUR, MH',
  edition: 'VOL. 04 // NO. 26',
  email: 'dhotreshrikant31@gmail.com',
  phone: '+91 7972112460',
  phoneHref: 'tel:+917972112460',
  github: 'https://github.com/shrikan1',
  linkedin: 'https://linkedin.com/in/shrikantdhotre',
  availability: 'SEEKING FULL STACK DEVELOPER INTERNSHIP',
};

export const HERO_MANIFESTO_LINES = [
  'FINAL-YEAR B.TECH\n(CGPA 9.12/10) SHIPPING\nREAL PRODUCTION CODE.',
  'REACT.JS, NODE.JS,\nPOSTGRESQL & GIT\nEND TO END.',
  'MIGRATING SCHEMAS.\nTESTING 88 APIS.\nZERO LINT ERRORS.',
  'COMPLEXITY IS EASY.\nSIMPLICITY TAKES\nDISCIPLINE.',
  'SHIP FAST.\nDEBUG SYSTEMATICALLY.\nDEPLOY ON LINUX VPS.',
  'SEEKING A FULL STACK\nDEVELOPER INTERNSHIP\n// 2026–2027.',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crossq-institute',
    issue: 'CASE FILE 01',
    title: 'CROSSQ INSTITUTE',
    subtitle: 'Live Learning Platform & Neon PostgreSQL Migration',
    category: 'FULL-STACK',
    year: '2026',
    role: 'Freelance Software Developer',
    image: '/assets/project-crossq.png',
    summary:
      'Production learning platform serving approximately 100 users across 5–6 courses with daily quiz updates, migrated cleanly from Supabase to Neon PostgreSQL.',
    story:
      'Developed and maintained the live platform end to end with Next.js, React.js, and TypeScript. Rehearsed and executed the migration from Supabase to Neon PostgreSQL—validating 40 table schemas and resolving authentication, database, and storage dependencies. Refactored the codebase to cut ESLint errors from 757 to 0 and warnings from 167 to 41, and managed production deployment on a Linux VPS with Nginx and SSL/HTTPS.',
    metrics: [
      { label: 'ACTIVE USERS', value: '~100' },
      { label: 'SCHEMAS', value: '40 TABLES' },
      { label: 'ESLINT FIX', value: '757 → 0' },
    ],
    stack: ['Next.js', 'React.js', 'TypeScript', 'Neon', 'PostgreSQL', 'Supabase', 'Linux VPS', 'Nginx'],
    githubUrl: 'https://github.com/shrikan1',
    liveUrl: 'https://crossq.in',
    featured: true,
  },
  {
    id: 'carbon-x-planet',
    issue: 'CASE FILE 02',
    title: 'CARBON X PLANET',
    subtitle: 'Carbon Credit Registry, REST APIs & Solidity Contracts',
    category: 'FULL-STACK',
    year: '2025',
    role: 'Full Stack Developer',
    image: '/assets/project-carbonx.png',
    summary:
      'Carbon credit registry backend with role-based access control across 4 user roles, smart-contract issuance, IPFS document verification, and 88 tested REST APIs.',
    story:
      'Built and validated REST APIs using Node.js, Express.js, and PostgreSQL—testing up to 88 endpoints in Postman to verify functionality and request-response handling. Implemented RBAC for 4 user roles covering authorization, project registration, verification, and marketplace workflows, and integrated Solidity contracts with IPFS document verification for carbon credit issuance and transfers.',
    metrics: [
      { label: 'APIS TESTED', value: '88' },
      { label: 'RBAC ACCESS', value: '4 ROLES' },
      { label: 'ON-CHAIN', value: 'SOLIDITY+IPFS' },
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'Solidity', 'IPFS', 'Postman'],
    githubUrl: 'https://github.com/shrikan1',
    liveUrl: 'https://carbonxplanet.me',
    featured: true,
  },
  {
    id: 'studynotion',
    issue: 'CASE FILE 03',
    title: 'STUDYNOTION',
    subtitle: 'MERN Stack Learning Management System',
    category: 'FULL-STACK',
    year: '2025',
    role: 'Full Stack Developer',
    image: '/assets/project-studynotion.png',
    summary:
      'Full-stack LMS featuring course publishing, student enrollment, JWT-based role access, responsive dashboards, and Cloudinary media management.',
    story:
      'Engineered an end-to-end learning management system using the MERN stack and Redux Toolkit. Implemented JWT authentication with role-based access separating instructor and student workflows, responsive course dashboards, enrollment flows, and Cloudinary media integration for course assets.',
    metrics: [
      { label: 'STACK', value: 'MERN' },
      { label: 'AUTH', value: 'JWT RBAC' },
      { label: 'MEDIA', value: 'CLOUDINARY' },
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux Toolkit', 'JWT', 'Cloudinary'],
    githubUrl: 'https://github.com/shrikan1',
    liveUrl: 'https://studynotion-git-main-shrikan1s-projects.vercel.app',
    featured: true,
  },
  {
    id: 'tracktoken',
    issue: 'CASE FILE 04',
    title: 'TRACKTOKEN',
    subtitle: 'LLM API Cost Optimizer & Workload Calculator',
    category: 'AI / DATA',
    year: '2026',
    role: 'Creator & Full Stack Developer',
    image: '/assets/project-tracktoken.png',
    summary:
      'No-account-required web tool to compare LLM API models across 6 providers, uncover prompt-caching and batch-pricing savings, and generate shareable cost optimization reports.',
    story:
      'Built and shipped TrackToken on Vercel with Next.js so teams can describe AI workloads in plain English (with optional AI-assisted extraction) or configure up to 10 workloads manually—choosing provider, model, monthly requests, token counts, task type, quality tier, repeated prefix caching %, and batch-eligible traffic %. Calculates estimated savings from published list pricing across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Together AI and generates a shareable report link before asking for an email.',
    metrics: [
      { label: 'PROVIDERS', value: '6 LLMS' },
      { label: 'WORKLOADS', value: 'UP TO 10' },
      { label: 'ACCESS', value: 'NO LOGIN' },
    ],
    stack: ['Next.js', 'React.js', 'TypeScript', 'LLM APIs', 'Vercel'],
    githubUrl: 'https://github.com/shrikan1',
    liveUrl: 'https://tracktoken-rust.vercel.app/',
    featured: true,
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    code: 'SEC-01',
    name: 'LANGUAGES & TOOLS',
    description: 'Core programming languages, version control, and CS fundamentals.',
    items: [
      { name: 'JavaScript', barcode: '110010110', level: 92, note: 'ESNext, async flows, DOM & full-stack apps' },
      { name: 'C++', barcode: '100111001', level: 84, note: 'OOP, DSA & problem solving' },
      { name: 'Python', barcode: '001101011', level: 86, note: 'Flask APIs, Pandas, NumPy & scikit-learn' },
      { name: 'SQL', barcode: '111001010', level: 90, note: 'PostgreSQL, MySQL, schema design & DBMS' },
      { name: 'Git & GitHub', barcode: '010110101', level: 90, note: 'Branching, PR workflows, version control & collaboration' },
      { name: 'CS Fundamentals', barcode: '101001101', level: 88, note: 'OOP, DSA, DBMS, OS & System Design' },
    ],
  },
  {
    code: 'SEC-02',
    name: 'FRONTEND & ML',
    description: 'Modern web interfaces, state management, and supervised ML.',
    items: [
      { name: 'React.js', barcode: '011011001', level: 94, note: 'Component architecture, hooks & dashboards' },
      { name: 'HTML5 & CSS3', barcode: '010011101', level: 92, note: 'Semantic markup & responsive layouts' },
      { name: 'Tailwind CSS', barcode: '110100101', level: 93, note: 'Utility-first UIs & clean design systems' },
      { name: 'Redux Toolkit', barcode: '001110110', level: 84, note: 'Predictable global state in MERN apps' },
      { name: 'Zustand', barcode: '101100110', level: 82, note: 'Lightweight client state management' },
      { name: 'Data & ML', barcode: '110001110', level: 82, note: 'Pandas, NumPy, scikit-learn & Supervised ML' },
    ],
  },
  {
    code: 'SEC-03',
    name: 'BACKEND & DEVOPS',
    description: 'REST APIs, relational/NoSQL databases, and Linux VPS deployment.',
    items: [
      { name: 'Node.js / Express', barcode: '100101110', level: 92, note: 'REST APIs, API integration, JWT & RBAC' },
      { name: 'Flask', barcode: '110110010', level: 80, note: 'Python REST backend for ML inference' },
      { name: 'PostgreSQL / Neon', barcode: '111010001', level: 90, note: '40-table migration & schema validation' },
      { name: 'MongoDB / MySQL', barcode: '010101101', level: 85, note: 'Document & relational data modeling' },
      { name: 'Supabase / Firebase', barcode: '001011101', level: 84, note: 'Auth, storage & real-time integrations' },
      { name: 'Docker / Linux VPS', barcode: '101010111', level: 86, note: 'Postman, Nginx, SSL/HTTPS & Vercel' },
    ],
  },
];

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'exp-crossq',
    period: '20 MAR 2026 — PRESENT',
    stamp: 'FREELANCE ROLE',
    title: 'Freelance Software Developer',
    institution: 'CrossQ Institute · crossq.in',
    location: 'Remote / Maharashtra',
    score: '~100 USERS',
    highlights: [
      'Developed and maintained a live learning platform serving approximately 100 users, supporting 5–6 courses and daily updates to 1–2 quizzes.',
      'Migrated Supabase to Neon PostgreSQL, validating 40 table schemas during migration rehearsal and resolving authentication, database, and storage dependencies.',
      'Reduced ESLint errors from 757 to 0 and warnings from 167 to 41 through TypeScript refactoring and systematic debugging.',
      'Managed production deployment on a Linux VPS with Nginx, SSL/HTTPS, and server troubleshooting.',
    ],
  },
  {
    id: 'exp-placito',
    period: '2 APR 2025 — 30 APR 2025',
    stamp: 'EXPERIENCE',
    title: 'Software Developer',
    institution: 'Placito',
    location: 'Maharashtra, India',
    score: '200+ STUDENTS',
    highlights: [
      'Developed a LeetCode-inspired coding platform serving 200+ students with an AI-assisted online code editor.',
      'Integrated Docker and deployed the application on a VPS using Next.js, React.js, and Tailwind CSS.',
    ],
  },
  {
    id: 'edu-btech',
    period: '2023 — 2027',
    stamp: 'EXPECTED GRAD: 2027',
    title: 'B.Tech — Electronics & Computer Engineering',
    institution: 'Maharashtra Institute of Technology, Chhatrapati Sambhajinagar',
    location: 'Chhatrapati Sambhajinagar, MH',
    score: 'CGPA: 9.12 / 10',
    highlights: [
      'Core coursework: OOP with C++, Data Structures & Algorithms, DBMS, Operating Systems, and System Design.',
      'Hands-on full-stack development across React.js, Next.js, Node.js, PostgreSQL, Docker, and Linux VPS deployment.',
    ],
  },
  {
    id: 'edu-certs',
    period: 'AUGUST 2026',
    stamp: 'SEMINAR & CERTS',
    title: 'Conference Presentation & Certifications',
    institution: '38th National Convention of Agricultural Engineers & National Seminar',
    location: 'India',
    score: 'VERIFIED',
    highlights: [
      'Presented “AI-Based Crop Recommendation for Sustainable Agriculture” (August 2026).',
      'Certification: MERN Stack — CodeHelp.',
      'Certification: Cyber Security — NPTEL.',
    ],
  },
];

export const PRESS_STATS = [
  { num: '9.12', label: 'B.TECH CGPA (OUT OF 10)' },
  { num: '300+', label: 'USERS & STUDENTS SERVED' },
  { num: '88', label: 'REST APIS TESTED' },
  { num: '92.1%', label: 'ML MODEL TEST ACCURACY' },
];
