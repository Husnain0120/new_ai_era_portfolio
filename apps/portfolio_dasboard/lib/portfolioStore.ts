'use client';

import { useEffect, useState } from 'react';

/* ---------- Types ---------- */
export type Project = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  desc: string;
  tags: string[];
  status: string;
  progress: number;
};

export type SkillCategory = {
  id: string;
  code: string;
  title: string;
  items: string[];
};

export type ProcessItem = {
  id: string;
  index: string;
  title: string;
  desc: string;
  tags: string[];
};

export type JourneyItem = {
  id: string;
  period: string;
  org: string;
  title: string;
  desc: string;
};

export type NumberItem = {
  id: string;
  value: string;
  label: string;
  hint: string;
};

export type Hero = {
  name: string;
  tag: string;
  location: string;
  bio: string;
  image: string;
  availability: string;
  phone: string;
  liveLeft: string;
  liveRight: string;
  showSocials: boolean;
  showFlow: boolean;
};

export type Intro = {
  enabled: boolean;
  duration: number;
  welcome: string;
  sub: string;
  showSkip: boolean;
  videoEnabled: boolean;
};

export type Music = {
  on: boolean;
  volume: number;
  autoplay: boolean;
  track: string;
};

export type About = { heading: string; bio: string; card: string };
export type Contact = {
  email: string;
  phone: string;
  location: string;
  languages: string;
};

export type PortfolioData = {
  hero: Hero;
  intro: Intro;
  music: Music;
  about: About;
  contact: Contact;
  projects: Project[];
  skills: SkillCategory[];
  process: ProcessItem[];
  journey: JourneyItem[];
  numbers: NumberItem[];
  activity: string[];
};

/* ---------- Defaults (from your portfolio) ---------- */
export const uid = () => Math.random().toString(36).slice(2, 9);

export const defaultPortfolio: PortfolioData = {
  hero: {
    name: 'Muhammad Husnain Rashid',
    tag: '02 / PORTFOLIO — MERN & AGENTIC AI',
    location: 'KAHUTA / RAWALPINDI, PK — SOFTWARE & WEB DEVELOPER',
    bio: 'MERN Stack & Next.js Developer. I build scalable SaaS products with Docker, CI/CD, Cloudinary WebP/Video pipelines, engineer secure backends, and solve complex problems using Python & Agentic AI.',
    image: 'husnain_image.png',
    availability: 'OPEN TO SOFTWARE ENGINEERING & FULL-STACK ROLES',
    phone: '0312-1980087 — RAWALPINDI, PAKISTAN',
    liveLeft:
      '● LIVE — EZITECH INTERN | FULL-STACK / NEXT.JS / DOCKER | CLOUDINARY WEBP / VIDEO UPLOAD',
    liveRight:
      'PYTHON & AGENTIC AI | SAAS ARCHITECTURE / MICROSERVICES | SCROLL TO EXPLORE ↓',
    showSocials: true,
    showFlow: true,
  },
  intro: {
    enabled: true,
    duration: 5,
    welcome: 'Thank you for unlocking my abilities',
    sub: 'Welcome to my portfolio',
    showSkip: true,
    videoEnabled: true,
  },
  music: {
    on: true,
    volume: 50,
    autoplay: true,
    track: 'blackinblack.mp3',
  },
  about: {
    heading: 'Technology is the starting point. Logic & Impact are the point.',
    bio: "I'm a motivated BSIT undergraduate at Virtual University of Pakistan and a MERN Stack / Next.js developer with hands-on internship experience at EZITECH, Rawalpindi. I love solving problems, building strong logic, and creating SaaS products with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB/Mysql, Cloudinary (WebP images & video upload), Docker, CI/CD, GitHub, Postman, and Agentic AI in Python.",
    card: 'Build SaaS that scales. Exploring Python & Agentic AI workflows to build autonomous, intelligent SaaS tools.',
  },
  contact: {
    email: 'muhammadhusnainrashid.bs@gmail.com',
    phone: '0312-1980087',
    location: 'Kahuta / Rawalpindi, Punjab, Pakistan',
    languages: 'English / Urdu (Native), Punjabi (Native)',
  },
  projects: [
    {
      id: uid(),
      index: '01',
      kicker: 'FULL-STACK SAAS & MEDIA PIPELINE',
      title: 'Scalable SaaS Platform @ EZITECH',
      desc: 'Developed frontend and backend modules with JWT/OAuth authentication, RESTful APIs, complete CRUD, Cloudinary image/video optimization (WebP), Postman API testing, and Dockerized deployment.',
      tags: [
        'Next.js',
        'Node.js',
        'MongoDB',
        'MySQL',
        'Docker',
        'Cloudinary WebP',
        'REST APIs',
        'Postman',
      ],
      status: 'Live',
      progress: 100,
    },
    {
      id: uid(),
      index: '02',
      kicker: 'AI + SAAS + AUTOMATION',
      title: 'Autonomous AI Agent Workflows',
      desc: 'Developed Python AI agents using autonomous AI algorithms for task automation, tool calling, Cloudinary media hooks, and intelligent task orchestration.',
      tags: ['Python', 'Agentic AI', 'REST APIs'],
      status: 'In Progress',
      progress: 82,
    },
    {
      id: uid(),
      index: '03',
      kicker: 'DEV-PIPELINE & INFRASTRUCTURE',
      title: 'SaaS Monorepo & Docker CI/CD Pipeline',
      desc: 'Production architecture with monorepo microservices, Docker containerization, automated CI/CD deployment flows, and AWS cloud basics.',
      tags: ['Docker', 'CI-CD', 'Microservices'],
      status: 'Completed',
      progress: 100,
    },
  ],
  skills: [
    {
      id: uid(),
      code: '01 / FRONTEND & FRAMEWORKS',
      title: 'Modern Web UI & SSR',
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
    },
    {
      id: uid(),
      code: '02 / BACKEND & DATABASES',
      title: 'MERN APIs & Security',
      items: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'MongoDB & MySQL',
        'JWT & OAuth',
        'CRUD Operations',
        'Microservices',
      ],
    },
    {
      id: uid(),
      code: '03 / MEDIA & CLOUD STORAGE',
      title: 'Cloudinary & WebP Pipeline',
      items: [
        'Cloudinary Upload',
        'Image WebP Conversion',
        'Video Upload & Streaming',
        'Multer / File Handling',
        'AWS Cloud Basics',
        'CDN Delivery',
      ],
    },
    {
      id: uid(),
      code: '04 / DEVOPS',
      title: 'Docker, CI/CD & QA',
      items: [
        'Docker Containers',
        'CI/CD Pipelines',
        'Git & GitHub',
        'Monorepo Architecture',
        'Postman API Testing',
        'Debugging & Optimization',
        'Agile Teamwork',
      ],
    },
    {
      id: uid(),
      code: '05 / AGENTIC AI',
      title: 'Autonomous Workflows',
      items: [
        'Python Programming',
        'AI Agents & Workflows',
        'Tool Calling & Integrations',
        'Automation Scripts',
        'Problem Solving',
      ],
    },
  ],
  process: [
    {
      id: uid(),
      index: '01',
      title: 'Build with aggressive precision.',
      desc: 'Full-stack development using React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB/MySQL, with secure JWT/OAuth authentication, Cloudinary WebP/Video uploads, and RESTful APIs.',
      tags: [
        'REACT.JS & NEXT.JS',
        'TYPESCRIPT',
        'NODE.JS & EXPRESS',
        'MONGODB & MYSQL',
        'CLOUDINARY MEDIA',
        'DOCKER & CI/CD',
      ],
    },
    {
      id: uid(),
      index: '02',
      title: 'Make complexity surrender.',
      desc: 'Logic, debugging & testing — break problems down and harden every endpoint and UI flow.',
      tags: ['DEBUGGING', 'POSTMAN', 'QA'],
    },
    {
      id: uid(),
      index: '03',
      title: 'Bring autonomous systems forward.',
      desc: 'Agentic AI & automation — Python agents, tool calling and workflow orchestration.',
      tags: ['PYTHON', 'AGENTIC AI', 'AUTOMATION'],
    },
  ],
  journey: [
    {
      id: uid(),
      period: 'MAR 2025 – MAY 2025 (3 MOS)',
      org: 'EZITECH RAWALPINDI',
      title: 'MERN Stack Developer (Intern)',
      desc: 'Developed full-stack modules, implemented JWT auth & REST APIs, Cloudinary media handling, Postman API testing, and gained exposure to AWS, monorepo, Docker, and microservices.',
    },
    {
      id: uid(),
      period: 'SEP 2022 – PRESENT',
      org: 'VIRTUAL UNIVERSITY OF PAKISTAN',
      title: 'BS in Business & Information Technology (BB&IT)',
      desc: 'Advancing key principles with software development, web architecture, databases, and systems thinking.',
    },
  ],
  numbers: [
    {
      id: uid(),
      value: '3+',
      label: 'Months of Industry Internship. Real Full-Stack Delivery.',
      hint: 'Completed a 3-month MERN Stack Developer internship at EZITECH (Mar–May 2025) in Rawalpindi, collaborating via GitHub in an Agile team.',
    },
    {
      id: uid(),
      value: '10+',
      label: 'SCALABLE WEB APPS & REPOS',
      hint: 'Build secure full-stack applications with JWT/OAuth, RESTful APIs, Cloudinary WebP/Video pipelines, and complete CRUD operations.',
    },
    {
      id: uid(),
      value: '100%',
      label: 'PROBLEM SOLVING & LOGIC FOCUS',
      hint: 'Actively advancing in Python, Agentic AI, Docker, CI/CD, and cloud deployment while completing BSIT degree studies.',
    },
  ],
  activity: [
    'Hero image edge fade + 3D scroll push-back added',
    'Navbar music button upgraded to icon-only pro controls',
    'Intro screen cinematic 5s + welcome text updated',
    'Autoplay unlock fixed on first scroll/interaction',
  ],
};

/* ---------- Persistence ---------- */
const STORAGE_KEY = 'portfolio_data_v1';

let saveTimer: ReturnType<typeof setTimeout> | null = null;

export function getPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') return defaultPortfolio;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPortfolio;
    const parsed = JSON.parse(raw);
    return { ...defaultPortfolio, ...parsed };
  } catch {
    return defaultPortfolio;
  }
}

export function savePortfolioData(data: PortfolioData) {
  if (typeof window === 'undefined') return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('portfolio-data-updated'));
  }, 120);
}

export function resetPortfolioData() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event('portfolio-data-updated'));
}

/* ---------- Hooks ---------- */
export function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>(defaultPortfolio);

  useEffect(() => {
    setData(getPortfolioData());
    const sync = () => setData(getPortfolioData());
    window.addEventListener('portfolio-data-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('portfolio-data-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return data;
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(defaultPortfolio);

  useEffect(() => {
    setData(getPortfolioData());
    const sync = () => setData(getPortfolioData());
    window.addEventListener('portfolio-data-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('portfolio-data-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const update = (fn: (d: PortfolioData) => PortfolioData) => {
    setData(prev => {
      const next = fn(prev);
      savePortfolioData(next);
      return next;
    });
  };

  return { data, update };
}
