import type { Project, SkillAccent, SkillCardData } from './dashboard-types';

export const PROJECTS_KEY = 'portfolio_projects_v1';
export const SKILLS_KEY = 'portfolio_skills_v1';

export const uid = () => Math.random().toString(36).slice(2, 9);

/* Optional URL: empty or "#" => hide button */
export const hasLink = (url?: string) => {
  const v = (url || '').trim();
  return v.length > 0 && v !== '#' && v !== 'http://' && v !== 'https://';
};

export const ACCENTS: Record<
  SkillAccent,
  { dot: string; pill: string; cardBorder: string }
> = {
  gold: {
    dot: 'bg-[#e6b884]',
    pill: 'border-white/10 bg-white/[0.04] text-[#d6d0c4]',
    cardBorder: 'border-white/10',
  },
  green: {
    dot: 'bg-emerald-400',
    pill: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    cardBorder: 'border-white/10',
  },
  purple: {
    dot: 'bg-purple-400',
    pill: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
    cardBorder: 'border-white/10',
  },
  amber: {
    dot: 'bg-amber-400',
    pill: 'border-white/10 bg-white/[0.04] text-[#d6d0c4]',
    cardBorder: 'border-[#e6b884]/40',
  },
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    index: '01',
    kicker: 'FULL-STACK SAAS & MEDIA PIPELINE',
    rightLabel: '',
    title: 'Scalable SaaS Platform @ EZITECH',
    desc: 'Developed frontend and backend modules with JWT/OAuth authentication, RESTful APIs, complete CRUD, Cloudinary image/video optimization (WebP), Postman API testing, and Dockerized deployment.',
    windowTitle: 'EZITECH-SAAS / CLOUDINARY-WEBP-VIDEO',
    image: '/projects/ezitech-saas.png',
    imageBadge: 'JWT AUTH + REST API',
    imageBadge2: 'CLOUDINARY WEBP / VIDEO UPLOAD',
    imageFooter: 'NEXT.JS / NODE.JS / MONGOD / MYSQL / DOCKER',
    tags: [
      'NEXT.JS',
      'REACT.JS',
      'NODE.JS',
      'MONGODB',
      'CLOUDINARY WEBP',
      'DOCKER',
      'POSTMAN',
    ],
    featured: true,
    liveUrl: '',
    repoUrl: 'https://github.com',
    codeUrl: 'https://github.com',
  },
  {
    id: 'p2',
    index: '02',
    kicker: 'PYTHON & AGENTIC AI',
    rightLabel: 'AI AUTOMATION',
    title: 'Autonomous AI Agent Workflows',
    desc: 'Developing Python skills and exploring autonomous AI agent workflows, tool calling, Cloudinary media hooks, and intelligent task orchestration.',
    windowTitle: 'PYTHON / AGENTIC-AI-WORKFLOWS',
    image: '/projects/agentic-ai.png',
    imageBadge: 'PYTHON + AUTONOMOUS AGENTS',
    imageBadge2: '',
    imageFooter: '',
    tags: ['PYTHON', 'AGENTIC AI', 'REST API'],
    featured: false,
    liveUrl: '',
    repoUrl: '',
    codeUrl: 'https://github.com',
  },
  {
    id: 'p3',
    index: '03',
    kicker: 'SAAS DEVOPS & ARCHITECTURE',
    rightLabel: 'CLOUD PIPELINE',
    title: 'SaaS Monorepo & Docker CI/CD Pipeline',
    desc: 'Practical architecture with monorepo setup, microservices, Docker containers, automated CI/CD deployment flows, and AWS cloud basics.',
    windowTitle: 'DOCKER / CI-CD / MONOREPO',
    image: '/projects/docker-cicd.png',
    imageBadge: 'DOCKER + GITHUB ACTIONS CI/CD',
    imageBadge2: '',
    imageFooter: '',
    tags: ['DOCKER', 'CI/CD', 'MICROSERVICES'],
    featured: false,
    liveUrl: '',
    repoUrl: '',
    codeUrl: 'https://github.com',
  },
];

export const INITIAL_SKILLS: SkillCardData[] = [
  {
    id: 's1',
    index: '01',
    code: 'FRONTEND & FRAMEWORKS',
    title: 'Modern Web UI & SSR',
    desc: '',
    items: [
      'Next.js (App Router)',
      'React.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'WebP Optimization',
      'Responsive UI',
    ],
    accent: 'gold',
    isProfileCard: false,
    links: [],
  },
  {
    id: 's2',
    index: '02',
    code: 'BACKEND & DATABASES',
    title: 'MERN APIs & Security',
    desc: '',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'MongoDB',
      'MySQL / SQL',
      'JWT & OAuth',
      'CRUD Operations',
      'Microservices',
    ],
    accent: 'gold',
    isProfileCard: false,
    links: [],
  },
  {
    id: 's3',
    index: '03',
    code: 'MEDIA & CLOUD STORAGE',
    title: 'Cloudinary & WebP Pipeline',
    desc: '',
    items: [
      'Cloudinary Upload',
      'Image WebP Compression',
      'Video Upload & Streaming',
      'Multer / File Handling',
      'AWS Cloud Basics',
      'CDN Delivery',
    ],
    accent: 'green',
    isProfileCard: false,
    links: [],
  },
  {
    id: 's4',
    index: '04',
    code: 'DEVOPS & TESTING',
    title: 'Docker, CI/CD & QA',
    desc: '',
    items: [
      'Docker Containers',
      'CI/CD Pipelines',
      'Git & GitHub',
      'Monorepo Architecture',
      'Postman API Testing',
      'Debugging & Optimization',
      'Agile Teamwork',
    ],
    accent: 'gold',
    isProfileCard: false,
    links: [],
  },
  {
    id: 's5',
    index: '05',
    code: 'PYTHON & AGENTIC AI',
    title: 'Autonomous Workflows',
    desc: '',
    items: [
      'Python Programming',
      'Agentic AI Workflows',
      'Tool Calling & Integration',
      'Logic Building',
      'Automation Scripts',
      'Problem Solving',
    ],
    accent: 'purple',
    isProfileCard: false,
    links: [],
  },
  {
    id: 's6',
    index: '06',
    code: 'DEVELOPER PROFILES & FREELANCE',
    title: 'GitHub, LinkedIn & Fiverr',
    desc: 'Clean, maintainable repositories with Agile collaboration, API test collections, and freelance delivery on Fiverr.',
    items: [],
    accent: 'amber',
    isProfileCard: true,
    links: [
      { label: 'GitHub', url: 'https://github.com' },
      { label: 'LinkedIn', url: 'https://linkedin.com' },
      { label: 'Fiverr', url: 'https://fiverr.com' },
    ],
  },
];
