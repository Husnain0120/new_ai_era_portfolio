'use client';

import React, { useEffect, useState } from 'react';

/* ==================== TYPES ==================== */
type Project = {
  id: string;
  index: string;
  kicker: string;
  rightLabel: string;
  title: string;
  desc: string;
  windowTitle: string;
  image: string;
  imageBadge: string;
  imageBadge2: string;
  imageFooter: string;
  tags: string[];
  featured: boolean;
  liveUrl: string;
  repoUrl: string;
  codeUrl: string;
};

type SkillAccent = 'gold' | 'green' | 'purple' | 'amber';

type SkillCard = {
  id: string;
  index: string;
  code: string;
  title: string;
  desc: string;
  items: string[];
  accent: SkillAccent;
  isProfileCard: boolean;
  links: { label: string; url: string }[];
};

/* ==================== INITIAL DATA ==================== */
const INITIAL_PROJECTS: Project[] = [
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
    liveUrl: '', // optional — add deployed link to show Live Preview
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

const INITIAL_SKILLS: SkillCard[] = [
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

const ACCENTS: Record<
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

const STORAGE_KEY = 'portfolio_dashboard_static_v1';

/* ==================== HELPERS ==================== */
const uid = () => Math.random().toString(36).slice(2, 9);

const editInputCls =
  'w-full rounded-lg border border-[#e6b884]/40 bg-[#141210] px-2.5 py-1.5 text-[13px] text-[#f6f2ea] outline-none focus:border-[#e6b884]';

const editSmallCls =
  'w-full rounded-lg border border-[#e6b884]/30 bg-[#141210] px-2 py-1 font-mono text-[10px] text-[#f6f2ea] outline-none focus:border-[#e6b884]';

/* Optional link check: empty or "#" => no button */
const hasLink = (url?: string) => {
  const v = (url || '').trim();
  return v.length > 0 && v !== '#' && v !== 'http://' && v !== 'https://';
};

function ActionBtn({
  onClick,
  children,
  variant = 'ghost',
}: {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'ghost' | 'gold' | 'danger' | 'save';
}) {
  const styles: Record<string, string> = {
    ghost:
      'border-white/15 bg-white/[0.04] text-[#c7c0b5] hover:border-[#e6b884]/50 hover:text-[#e6b884]',
    gold: 'border-[#e6b884]/60 bg-[#e6b884]/20 text-[#f0c9a3] hover:bg-[#e6b884] hover:text-black',
    danger: 'border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20',
    save: 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-black',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

function CardActionBar({
  editing,
  label,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: {
  editing: boolean;
  label: string;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <p className="font-mono-label text-[9.5px] tracking-wider text-[#9c958a]">
        {editing ? (
          <>
            <span className="text-[#e6b884]">●</span> EDITING — {label}
          </>
        ) : (
          <>● {label}</>
        )}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {editing ? (
          <>
            <ActionBtn onClick={onSave} variant="save">
              ✓ Save
            </ActionBtn>
            <ActionBtn onClick={onCancel} variant="ghost">
              Cancel
            </ActionBtn>
            <ActionBtn onClick={onDelete} variant="danger">
              Delete
            </ActionBtn>
          </>
        ) : (
          <>
            <ActionBtn onClick={onEdit} variant="gold">
              ✎ Edit
            </ActionBtn>
            <ActionBtn onClick={onDelete} variant="danger">
              ✕
            </ActionBtn>
          </>
        )}
      </div>
    </div>
  );
}

/* ==================== FEATURED PROJECT CARD ==================== */
function FeaturedProjectCard({
  project,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: {
  project: Project;
  editing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onChange: (patch: Partial<Project>) => void;
}) {
  const showLive = hasLink(project.liveUrl);
  const showRepo = hasLink(project.repoUrl || project.codeUrl);

  return (
    <article className="relative mb-6 rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-5 md:p-6">
      <CardActionBar
        editing={editing}
        label="FEATURED PROJECT"
        onEdit={onEdit}
        onSave={onSave}
        onCancel={onCancel}
        onDelete={onDelete}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* LEFT: Browser Mockup */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0c0b]">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="flex shrink-0 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#e6b884]/80" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </span>
            {editing ? (
              <input
                value={project.windowTitle}
                onChange={e => onChange({ windowTitle: e.target.value })}
                placeholder="WINDOW HEADER TITLE"
                className={`${editSmallCls} text-center`}
              />
            ) : (
              <span className="truncate px-3 py-0.5 font-mono-label text-[9.5px] tracking-wider text-[#d6d0c4]">
                {project.windowTitle}
              </span>
            )}
            <span className="shrink-0 text-[#9c958a]">↗</span>
          </div>

          {editing ? (
            <div className="space-y-3 p-4">
              <label className="block">
                <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                  IMAGE PATH / URL
                </span>
                <input
                  value={project.image}
                  onChange={e => onChange({ image: e.target.value })}
                  className={editSmallCls}
                />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                    IMAGE BADGE 1
                  </span>
                  <input
                    value={project.imageBadge}
                    onChange={e => onChange({ imageBadge: e.target.value })}
                    className={editSmallCls}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                    IMAGE BADGE 2
                  </span>
                  <input
                    value={project.imageBadge2}
                    onChange={e => onChange({ imageBadge2: e.target.value })}
                    className={editSmallCls}
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                  FOOTER STACK BAR
                </span>
                <input
                  value={project.imageFooter}
                  onChange={e => onChange({ imageFooter: e.target.value })}
                  className={editSmallCls}
                />
              </label>
              {project.image && (
                <div className="overflow-hidden rounded-lg border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-[140px] w-full object-cover opacity-80"
                    onError={e => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        'none';
                    }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="relative">
              <img
                src={project.image}
                alt={project.title}
                className="h-[240px] w-full object-cover"
                onError={e => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = 'none';
                  el.parentElement?.classList.add(
                    'bg-gradient-to-br',
                    'from-[#1c1712]',
                    'to-[#0d0c0b]',
                    'h-[240px]'
                  );
                }}
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                {project.imageBadge && (
                  <span className="rounded-full border border-[#e6b884]/40 bg-black/75 px-3 py-1 text-[9.5px] font-semibold tracking-wide text-[#e6b884] backdrop-blur">
                    {project.imageBadge}
                  </span>
                )}
                {project.imageBadge2 && (
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-950/70 px-3 py-1 text-[9.5px] font-semibold tracking-wide text-emerald-300 backdrop-blur">
                    {project.imageBadge2}
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                {project.imageFooter && (
                  <span className="truncate rounded-full border border-white/10 bg-black/75 px-3 py-1 font-mono-label text-[9px] text-[#d6d0c4] backdrop-blur">
                    {project.imageFooter}
                  </span>
                )}
                {showRepo && (
                  <a
                    href={project.repoUrl || project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-full border border-white/15 bg-black/80 px-3 py-1 text-[9.5px] font-semibold text-[#f6f2ea] backdrop-blur hover:border-[#e6b884] hover:text-[#e6b884]"
                  >
                    View Repo ↗
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Content */}
        <div className="flex flex-col justify-center">
          {editing ? (
            <div className="space-y-3">
              <div className="grid grid-cols-[70px_1fr] gap-2">
                <input
                  value={project.index}
                  onChange={e => onChange({ index: e.target.value })}
                  placeholder="01"
                  className={editSmallCls}
                />
                <input
                  value={project.kicker}
                  onChange={e => onChange({ kicker: e.target.value })}
                  placeholder="KICKER"
                  className={editSmallCls}
                />
              </div>
              <input
                value={project.title}
                onChange={e => onChange({ title: e.target.value })}
                placeholder="Project Title"
                className={`${editInputCls} font-serif-editorial text-[22px]`}
              />
              <textarea
                rows={4}
                value={project.desc}
                onChange={e => onChange({ desc: e.target.value })}
                placeholder="Description"
                className={`${editInputCls} resize-none leading-relaxed`}
              />
              <input
                value={project.tags.join(', ')}
                onChange={e =>
                  onChange({
                    tags: e.target.value
                      .split(',')
                      .map(t => t.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="TAGS (comma separated)"
                className={editSmallCls}
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                    LIVE URL (optional — leave empty to hide preview btn)
                  </span>
                  <input
                    value={project.liveUrl}
                    onChange={e => onChange({ liveUrl: e.target.value })}
                    placeholder="https://your-app.vercel.app"
                    className={editSmallCls}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                    GITHUB URL (optional — leave empty to hide)
                  </span>
                  <input
                    value={project.repoUrl || project.codeUrl}
                    onChange={e =>
                      onChange({
                        repoUrl: e.target.value,
                        codeUrl: e.target.value,
                      })
                    }
                    placeholder="https://github.com/user/repo"
                    className={editSmallCls}
                  />
                </label>
              </div>
              <label className="flex items-center gap-2 pt-1 text-[11px] text-[#c7c0b5]">
                <input
                  type="checkbox"
                  checked={project.featured}
                  onChange={e => onChange({ featured: e.target.checked })}
                  className="accent-[#e6b884]"
                />
                Featured Large Card (top)
              </label>
            </div>
          ) : (
            <>
              <p className="font-mono-label text-[10px] tracking-wider">
                <span className="text-[#e6b884]">{project.index}</span>{' '}
                <span className="text-[#9c958a]">/ {project.kicker}</span>
              </p>
              <h3 className="mt-2 font-serif-editorial text-[30px] leading-[1.08] text-[#f6f2ea]">
                {project.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-[#b8b2a6]">
                {project.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map(t => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-label text-[9.5px] text-[#c7c0b5]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Optional buttons: only render when link provided */}
              {(showLive || showRepo) && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {showLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#e6b884] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#f0c9a3]"
                    >
                      Live Preview ↗
                    </a>
                  )}
                  {showRepo && (
                    <a
                      href={project.repoUrl || project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[12px] font-semibold text-[#f6f2ea] hover:border-[#e6b884]"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

/* ==================== GRID PROJECT CARD ==================== */
function GridProjectCard({
  project,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: {
  project: Project;
  editing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onChange: (patch: Partial<Project>) => void;
}) {
  const showCode = hasLink(project.codeUrl || project.repoUrl);
  const showLive = hasLink(project.liveUrl);

  return (
    <article className="relative rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-5">
      <CardActionBar
        editing={editing}
        label={`PROJECT #${project.index}`}
        onEdit={onEdit}
        onSave={onSave}
        onCancel={onCancel}
        onDelete={onDelete}
      />

      {/* Mockup */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0c0b]">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
          <span className="flex shrink-0 gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e6b884]/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          </span>
          {editing ? (
            <input
              value={project.windowTitle}
              onChange={e => onChange({ windowTitle: e.target.value })}
              placeholder="WINDOW HEADER TITLE"
              className={`${editSmallCls} text-center`}
            />
          ) : (
            <span className="truncate px-2 font-mono-label text-[9px] tracking-wider text-[#d6d0c4]">
              {project.windowTitle}
            </span>
          )}
          <span className="shrink-0">↗</span>
        </div>

        {editing ? (
          <div className="space-y-2.5 p-3">
            <label className="block">
              <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                IMAGE PATH / URL
              </span>
              <input
                value={project.image}
                onChange={e => onChange({ image: e.target.value })}
                className={editSmallCls}
              />
            </label>
            <label className="block">
              <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
                IMAGE BADGE
              </span>
              <input
                value={project.imageBadge}
                onChange={e => onChange({ imageBadge: e.target.value })}
                className={editSmallCls}
              />
            </label>
          </div>
        ) : (
          <div className="relative">
            <img
              src={project.image}
              alt={project.title}
              className="h-[170px] w-full object-cover"
              onError={e => {
                const el = e.currentTarget as HTMLImageElement;
                el.style.display = 'none';
                el.parentElement?.classList.add(
                  'bg-gradient-to-br',
                  'from-[#1c1712]',
                  'to-[#0d0c0b]',
                  'h-[170px]'
                );
              }}
            />
            {project.imageBadge && (
              <span className="absolute left-3 top-3 rounded-full border border-[#e6b884]/40 bg-black/80 px-3 py-1 text-[9px] font-semibold tracking-wide text-[#e6b884] backdrop-blur">
                {project.imageBadge}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      {editing ? (
        <div className="mt-4 space-y-2.5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[60px_1fr_1fr]">
            <input
              value={project.index}
              onChange={e => onChange({ index: e.target.value })}
              placeholder="01"
              className={editSmallCls}
            />
            <input
              value={project.kicker}
              onChange={e => onChange({ kicker: e.target.value })}
              placeholder="KICKER"
              className={editSmallCls}
            />
            <input
              value={project.rightLabel}
              onChange={e => onChange({ rightLabel: e.target.value })}
              placeholder="RIGHT LABEL"
              className={editSmallCls}
            />
          </div>
          <input
            value={project.title}
            onChange={e => onChange({ title: e.target.value })}
            placeholder="Project Title"
            className={`${editInputCls} font-serif-editorial text-[18px]`}
          />
          <textarea
            rows={3}
            value={project.desc}
            onChange={e => onChange({ desc: e.target.value })}
            placeholder="Description"
            className={`${editInputCls} resize-none text-[12px]`}
          />
          <input
            value={project.tags.join(', ')}
            onChange={e =>
              onChange({
                tags: e.target.value
                  .split(',')
                  .map(t => t.trim())
                  .filter(Boolean),
              })
            }
            placeholder="TAGS (comma separated)"
            className={editSmallCls}
          />
          <label className="block">
            <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
              CODE / GITHUB URL (optional — empty to hide Code button)
            </span>
            <input
              value={project.codeUrl}
              onChange={e => onChange({ codeUrl: e.target.value })}
              placeholder="https://github.com/user/repo"
              className={editSmallCls}
            />
          </label>
          <label className="block">
            <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
              LIVE URL (optional — deploy link for Preview)
            </span>
            <input
              value={project.liveUrl}
              onChange={e => onChange({ liveUrl: e.target.value })}
              placeholder="https://app.vercel.app"
              className={editSmallCls}
            />
          </label>
          <label className="flex items-center gap-2 text-[11px] text-[#c7c0b5]">
            <input
              type="checkbox"
              checked={project.featured}
              onChange={e => onChange({ featured: e.target.checked })}
              className="accent-[#e6b884]"
            />
            Featured Large Card
          </label>
        </div>
      ) : (
        <>
          <div className="mt-4 flex items-center justify-between gap-2 font-mono-label text-[9px]">
            <span className="truncate tracking-wider text-[#e6b884]">
              {project.index} / {project.kicker}
            </span>
            <span className="shrink-0 text-[#7d786f]">
              {project.rightLabel}
            </span>
          </div>
          <h3 className="mt-1.5 font-serif-editorial text-[22px] leading-[1.1] text-[#f6f2ea]">
            {project.title}
          </h3>
          <p className="mt-2 text-[12px] leading-relaxed text-[#9c958a]">
            {project.desc}
          </p>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
            <div className="flex flex-wrap gap-1">
              {project.tags.map(t => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-label text-[9px] text-[#c7c0b5]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {showLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-label text-[10px] text-[#e6b884] hover:text-white"
                >
                  Preview ↗
                </a>
              )}
              {showCode && (
                <a
                  href={project.codeUrl || project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-label text-[10px] text-[#e6b884] hover:text-white"
                >
                  Code ↗
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </article>
  );
}

/* ==================== SKILL CARD ==================== */
function SkillCardView({
  skill,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: {
  skill: SkillCard;
  editing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onChange: (patch: Partial<SkillCard>) => void;
}) {
  const st = ACCENTS[skill.accent];

  return (
    <article
      className={`relative flex flex-col rounded-2xl border ${st.cardBorder} bg-[#0b0a09]/85 p-5`}
    >
      <CardActionBar
        editing={editing}
        label={`SKILL #${skill.index}`}
        onEdit={onEdit}
        onSave={onSave}
        onCancel={onCancel}
        onDelete={onDelete}
      />

      {editing ? (
        <div className="space-y-2.5">
          <div className="grid grid-cols-[56px_1fr] gap-2">
            <input
              value={skill.index}
              onChange={e => onChange({ index: e.target.value })}
              placeholder="01"
              className={editSmallCls}
            />
            <input
              value={skill.code}
              onChange={e => onChange({ code: e.target.value })}
              placeholder="CODE"
              className={editSmallCls}
            />
          </div>
          <input
            value={skill.title}
            onChange={e => onChange({ title: e.target.value })}
            placeholder="Skill Card Title"
            className={`${editInputCls} font-serif-editorial text-[18px]`}
          />
          <textarea
            rows={2}
            value={skill.desc}
            onChange={e => onChange({ desc: e.target.value })}
            placeholder="Description (profile card only)"
            className={`${editInputCls} resize-none text-[11.5px]`}
          />
          <input
            value={skill.items.join(', ')}
            onChange={e =>
              onChange({
                items: e.target.value
                  .split(',')
                  .map(t => t.trim())
                  .filter(Boolean),
              })
            }
            placeholder="Items (comma separated)"
            className={editSmallCls}
          />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <select
              value={skill.accent}
              onChange={e =>
                onChange({ accent: e.target.value as SkillAccent })
              }
              className={editSmallCls}
            >
              <option value="gold">Gold Accent</option>
              <option value="green">Green / Teal</option>
              <option value="purple">Purple</option>
              <option value="amber">Amber Border (Profile)</option>
            </select>
            <label className="flex items-center gap-1.5 text-[10.5px] text-[#c7c0b5]">
              <input
                type="checkbox"
                checked={skill.isProfileCard}
                onChange={e => onChange({ isProfileCard: e.target.checked })}
                className="accent-[#e6b884]"
              />
              Profile Links Card
            </label>
          </div>
          <textarea
            rows={3}
            value={skill.links.map(l => `${l.label}|${l.url}`).join('\n')}
            onChange={e =>
              onChange({
                links: e.target.value
                  .split('\n')
                  .map(line => line.split('|'))
                  .filter(parts => parts[0]?.trim())
                  .map(parts => ({
                    label: parts[0].trim(),
                    url: (parts[1] || '#').trim(),
                  })),
              })
            }
            placeholder={
              'GitHub|https://github.com\nLinkedIn|https://linkedin.com'
            }
            className={`${editSmallCls} resize-none`}
          />
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-2">
            <p className="font-mono-label text-[9.5px] tracking-wider text-[#9c958a]">
              <span className="text-[#e6b884]">{skill.index}</span> /{' '}
              {skill.code}
            </p>
            <span
              className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${st.dot}`}
            />
          </div>

          <h3 className="mt-1.5 font-serif-editorial text-[21px] leading-[1.1] text-[#f6f2ea]">
            {skill.title}
          </h3>

          {skill.isProfileCard ? (
            <>
              {skill.desc && (
                <p className="mt-2 text-[11.5px] leading-relaxed text-[#9c958a]">
                  {skill.desc}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.links.map(l => (
                  <a
                    key={l.label}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[11.5px] font-semibold transition-all ${
                      l.label.toLowerCase() === 'fiverr'
                        ? 'border-[#1dbf73]/40 bg-[#1dbf73]/10 text-[#1dbf73] hover:bg-[#1dbf73] hover:text-black'
                        : 'border-white/10 bg-white/[0.04] text-[#e2dcd0] hover:border-[#e6b884]/50 hover:text-[#e6b884]'
                    }`}
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {skill.items.map(it => (
                <span
                  key={it}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium ${st.pill}`}
                >
                  {it}
                </span>
              ))}
            </div>
          )}
        </>
      )}
    </article>
  );
}

/* ==================== TABS ==================== */
type TabKey =
  | 'projects'
  | 'skills'
  | 'hero'
  | 'intro'
  | 'music'
  | 'about'
  | 'process'
  | 'numbers'
  | 'journey'
  | 'contact'
  | 'activity';

const TABS: { key: TabKey; label: string; hint: string; enabled: boolean }[] = [
  { key: 'projects', label: 'Projects', hint: 'Active CRUD', enabled: true },
  { key: 'skills', label: 'Skills', hint: 'Active CRUD', enabled: true },
  { key: 'hero', label: 'Hero', hint: 'Disabled', enabled: false },
  { key: 'intro', label: 'Intro Screen', hint: 'Disabled', enabled: false },
  { key: 'music', label: 'Music', hint: 'Disabled', enabled: false },
  { key: 'about', label: 'About', hint: 'Disabled', enabled: false },
  { key: 'process', label: 'Process', hint: 'Disabled', enabled: false },
  { key: 'numbers', label: 'Numbers', hint: 'Disabled', enabled: false },
  { key: 'journey', label: 'Journey', hint: 'Disabled', enabled: false },
  { key: 'contact', label: 'Contact', hint: 'Disabled', enabled: false },
  { key: 'activity', label: 'Activity', hint: 'Disabled', enabled: false },
];

/* ==================== MAIN PAGE ==================== */
export default function DashboardPage() {
  const [tab, setTab] = useState<TabKey>('projects');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [skills, setSkills] = useState<SkillCard[]>(INITIAL_SKILLS);

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectDraft, setProjectDraft] = useState<Project | null>(null);

  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillDraft, setSkillDraft] = useState<SkillCard | null>(null);

  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.projects)) setProjects(parsed.projects);
        if (Array.isArray(parsed.skills)) setSkills(parsed.skills);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const flash = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1100);
  };

  const persist = (nextProjects: Project[], nextSkills: SkillCard[]) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ projects: nextProjects, skills: nextSkills })
      );
    } catch {
      /* ignore */
    }
  };

  /* -------- PROJECT EDIT FLOW -------- */
  const startEditProject = (p: Project) => {
    setEditingProjectId(p.id);
    setProjectDraft({ ...p, tags: [...p.tags] });
  };

  const saveProject = () => {
    if (!projectDraft) return;
    const next = projects.map(p =>
      p.id === projectDraft.id ? projectDraft : p
    );
    setProjects(next);
    persist(next, skills);
    setEditingProjectId(null);
    setProjectDraft(null);
    flash();
  };

  const cancelProject = () => {
    if (editingProjectId && projectDraft) {
      const original = projects.find(p => p.id === editingProjectId);
      if (original && original.title === 'New Project Title') {
        const cleaned = projects.filter(p => p.id !== editingProjectId);
        setProjects(cleaned);
        persist(cleaned, skills);
      }
    }
    setEditingProjectId(null);
    setProjectDraft(null);
  };

  const deleteProject = (id: string) => {
    const next = projects.filter(p => p.id !== id);
    setProjects(next);
    persist(next, skills);
    if (editingProjectId === id) {
      setEditingProjectId(null);
      setProjectDraft(null);
    }
    flash();
  };

  const addNewProject = () => {
    const newId = uid();
    const draft: Project = {
      id: newId,
      index: String(projects.length + 1).padStart(2, '0'),
      kicker: 'NEW CATEGORY',
      rightLabel: '',
      title: 'New Project Title',
      desc: 'Describe this project...',
      windowTitle: 'PROJECT / WINDOW-TITLE',
      image: '/projects/placeholder.png',
      imageBadge: 'BADGE 1',
      imageBadge2: '',
      imageFooter: '',
      tags: ['TAG1', 'TAG2'],
      featured: false,
      liveUrl: '',
      repoUrl: '',
      codeUrl: '',
    };
    setProjects(prev => [...prev, draft]);
    setEditingProjectId(newId);
    setProjectDraft({ ...draft });
  };

  const patchProjectDraft = (patch: Partial<Project>) => {
    setProjectDraft(prev => (prev ? { ...prev, ...patch } : prev));
  };

  /* -------- SKILL EDIT FLOW -------- */
  const startEditSkill = (s: SkillCard) => {
    setEditingSkillId(s.id);
    setSkillDraft({
      ...s,
      items: [...s.items],
      links: s.links.map(l => ({ ...l })),
    });
  };

  const saveSkill = () => {
    if (!skillDraft) return;
    const next = skills.map(s => (s.id === skillDraft.id ? skillDraft : s));
    setSkills(next);
    persist(projects, next);
    setEditingSkillId(null);
    setSkillDraft(null);
    flash();
  };

  const cancelSkill = () => {
    if (editingSkillId && skillDraft) {
      const original = skills.find(s => s.id === editingSkillId);
      if (original && original.title === 'New Skill Card') {
        const cleaned = skills.filter(s => s.id !== editingSkillId);
        setSkills(cleaned);
        persist(projects, cleaned);
      }
    }
    setEditingSkillId(null);
    setSkillDraft(null);
  };

  const deleteSkill = (id: string) => {
    const next = skills.filter(s => s.id !== id);
    setSkills(next);
    persist(projects, next);
    if (editingSkillId === id) {
      setEditingSkillId(null);
      setSkillDraft(null);
    }
    flash();
  };

  const addNewSkill = () => {
    const newId = uid();
    const draft: SkillCard = {
      id: newId,
      index: String(skills.length + 1).padStart(2, '0'),
      code: 'NEW CATEGORY',
      title: 'New Skill Card',
      desc: '',
      items: ['Skill 1', 'Skill 2'],
      accent: 'gold',
      isProfileCard: false,
      links: [],
    };
    setSkills(prev => [...prev, draft]);
    setEditingSkillId(newId);
    setSkillDraft({ ...draft });
  };

  const patchSkillDraft = (patch: Partial<SkillCard>) => {
    setSkillDraft(prev => (prev ? { ...prev, ...patch } : prev));
  };

  /* Split featured vs grid for view */
  const viewProjects = projects.map(p =>
    editingProjectId === p.id && projectDraft ? projectDraft : p
  );
  const featuredProject = viewProjects.find(p => p.featured);
  const gridProjects = viewProjects.filter(p => !p.featured);

  const viewSkills = skills.map(s =>
    editingSkillId === s.id && skillDraft ? skillDraft : s
  );

  return (
    <main className="min-h-screen bg-[#050505] text-[#f6f2ea] selection:bg-[#d4a373] selection:text-black">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono-label text-[11px] text-[#e6b884]">
              CONTROL CENTER // PROJECTS + SKILLS
            </div>
            <h1 className="mt-1 font-serif-editorial text-[26px] leading-none">
              Portfolio Dashboard
            </h1>
            <p className="mt-1 text-[12.5px] text-[#a8a196]">
              Same cards · Edit inline · Live Preview only if deployed link
              added
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {savedFlash && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono-label text-[10.5px] text-emerald-400">
                ✓ Saved
              </span>
            )}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#e6b884]/50 bg-[#e6b884]/15 px-4 py-2 text-[12.5px] font-semibold hover:bg-[#e6b884] hover:text-black transition-all"
            >
              Open Portfolio ↗
            </a>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-2 lg:flex-col lg:overflow-visible">
              {TABS.map(t => {
                const active = tab === t.key;
                const disabled = !t.enabled;
                return (
                  <button
                    key={t.key}
                    disabled={disabled}
                    onClick={() => !disabled && setTab(t.key)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-all lg:w-full ${
                      active
                        ? 'bg-[#e6b884]/15 text-[#f6f2ea] ring-1 ring-[#e6b884]/40'
                        : disabled
                          ? 'cursor-not-allowed text-[#5c5852] opacity-60'
                          : 'text-[#c7c0b5] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span className="flex flex-col">
                      <span className="text-[12.5px] font-semibold whitespace-nowrap">
                        {t.label}
                      </span>
                      <span
                        className={`font-mono-label text-[9px] whitespace-nowrap ${
                          disabled ? 'text-[#5c5852]' : 'text-[#7d786f]'
                        }`}
                      >
                        {t.hint}
                      </span>
                    </span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
                    )}
                    {disabled && <span className="text-[10px]">🔒</span>}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div>
            {/* ============ PROJECTS TAB ============ */}
            {tab === 'projects' && (
              <div>
                <div className="mb-6 flex items-end justify-between">
                  <div>
                    <p className="font-mono-label text-[10.5px] text-[#e6b884]">
                      02 / SELECTED WORK &amp; PRODUCTION PROJECTS
                    </p>
                    <h2 className="mt-1.5 font-serif-editorial text-[34px] leading-none text-[#f6f2ea]">
                      Ideas are a start.{' '}
                      <span className="italic text-[#e6b884]">
                        This is the work.
                      </span>
                    </h2>
                  </div>
                  <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-label text-[9.5px] text-[#c7c0b5] sm:inline">
                    {projects.length} cards
                  </span>
                </div>

                {featuredProject && (
                  <FeaturedProjectCard
                    project={featuredProject}
                    editing={editingProjectId === featuredProject.id}
                    onEdit={() => startEditProject(featuredProject)}
                    onSave={saveProject}
                    onCancel={cancelProject}
                    onDelete={() => deleteProject(featuredProject.id)}
                    onChange={patchProjectDraft}
                  />
                )}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {gridProjects.map(p => (
                    <GridProjectCard
                      key={p.id}
                      project={p}
                      editing={editingProjectId === p.id}
                      onEdit={() => startEditProject(p)}
                      onSave={saveProject}
                      onCancel={cancelProject}
                      onDelete={() => deleteProject(p.id)}
                      onChange={patchProjectDraft}
                    />
                  ))}
                </div>

                <button
                  onClick={addNewProject}
                  className="mt-6 w-full rounded-2xl border border-dashed border-[#e6b884]/45 bg-[#e6b884]/[0.04] px-4 py-5 text-[13px] font-semibold text-[#e6b884] transition-all hover:bg-[#e6b884]/15"
                >
                  + Add New Project Card
                </button>
              </div>
            )}

            {/* ============ SKILLS TAB ============ */}
            {tab === 'skills' && (
              <div>
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-mono-label text-[10.5px] text-[#e6b884]">
                      03 / TECHNICAL ARSENAL &amp; PRO STACK
                    </p>
                    <h2 className="mt-1.5 font-serif-editorial text-[34px] leading-none text-[#f6f2ea]">
                      Full-Stack Precision.{' '}
                      <span className="block italic text-[#e6b884]">
                        Production-Grade Stack.
                      </span>
                    </h2>
                  </div>
                  <p className="max-w-[340px] text-[12px] leading-relaxed text-[#9c958a]">
                    From React/Next.js interfaces and Cloudinary WebP/Video
                    pipelines to Dockerized Node backends and Python Agentic AI.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {viewSkills.map(s => (
                    <SkillCardView
                      key={s.id}
                      skill={s}
                      editing={editingSkillId === s.id}
                      onEdit={() => startEditSkill(s)}
                      onSave={saveSkill}
                      onCancel={cancelSkill}
                      onDelete={() => deleteSkill(s.id)}
                      onChange={patchSkillDraft}
                    />
                  ))}
                </div>

                <button
                  onClick={addNewSkill}
                  className="mt-6 w-full rounded-2xl border border-dashed border-[#e6b884]/45 bg-[#e6b884]/[0.04] px-4 py-5 text-[13px] font-semibold text-[#e6b884] transition-all hover:bg-[#e6b884]/15"
                >
                  + Add New Skill Card
                </button>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-8 border-t border-white/10 pt-4 text-center font-mono-label text-[10.5px] text-[#7d786f]">
          OPTIONAL BUTTONS · LIVE PREVIEW ONLY WHEN LINK ADDED · SAVED TO
          LOCALSTORAGE
        </footer>
      </div>
    </main>
  );
}
