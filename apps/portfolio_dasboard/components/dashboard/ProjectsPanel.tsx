'use client';

import { INITIAL_PROJECTS, PROJECTS_KEY, uid } from '@/lib/dashboard-data';
import type { Project } from '@/lib/dashboard-types';
import { useEffect, useState } from 'react';
import { FeaturedProjectCard, GridProjectCard } from './ProjectCards';

export default function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Project | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setProjects(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (next: Project[]) => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const startEdit = (p: Project) => {
    setEditingId(p.id);
    setDraft({ ...p, tags: [...p.tags] });
  };

  const cancelEdit = () => {
    if (editingId && draft) {
      const original = projects.find(p => p.id === editingId);
      if (original && original.title === 'New Project Title') {
        const cleaned = projects.filter(p => p.id !== editingId);
        setProjects(cleaned);
        persist(cleaned);
      }
    }
    setEditingId(null);
    setDraft(null);
  };

  const save = () => {
    if (!draft) return;
    const next = projects.map(p => (p.id === draft.id ? draft : p));
    setProjects(next);
    persist(next);
    setEditingId(null);
    setDraft(null);
  };

  const remove = (id: string) => {
    const next = projects.filter(p => p.id !== id);
    setProjects(next);
    persist(next);
    if (editingId === id) {
      setEditingId(null);
      setDraft(null);
    }
  };

  const add = () => {
    const newId = uid();
    const fresh: Project = {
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
    setProjects(prev => [...prev, fresh]);
    setEditingId(newId);
    setDraft({ ...fresh });
  };

  const patch = (p: Partial<Project>) => {
    setDraft(prev => (prev ? { ...prev, ...p } : prev));
  };

  /* Keep placement stable while editing */
  const featuredOriginal = projects.find(p => p.featured);
  const featuredView =
    featuredOriginal && editingId === featuredOriginal.id && draft
      ? draft
      : featuredOriginal;

  const gridView = projects
    .filter(p => !p.featured)
    .map(p => (editingId === p.id && draft ? draft : p));

  const cardHandlers = (p: Project) => ({
    project: p,
    editing: editingId === p.id,
    onEdit: () => startEdit(p),
    onSave: save,
    onCancel: cancelEdit,
    onDelete: () => remove(p.id),
    onChange: patch,
  });

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="font-mono-label text-[10.5px] text-[#e6b884]">
            02 / SELECTED WORK &amp; PRODUCTION PROJECTS
          </p>
          <h2 className="mt-1.5 font-serif-editorial text-[34px] leading-none text-[#f6f2ea]">
            Ideas are a start.{' '}
            <span className="italic text-[#e6b884]">This is the work.</span>
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-label text-[9.5px] text-[#c7c0b5] sm:inline">
          {projects.length} cards
        </span>
      </div>

      {featuredView && <FeaturedProjectCard {...cardHandlers(featuredView)} />}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {gridView.map(p => (
          <GridProjectCard key={p.id} {...cardHandlers(p)} />
        ))}
      </div>

      <button
        onClick={add}
        className="mt-6 w-full rounded-2xl border border-dashed border-[#e6b884]/45 bg-[#e6b884]/[0.04] px-4 py-5 text-[13px] font-semibold text-[#e6b884] transition-all hover:bg-[#e6b884]/15"
      >
        + Add New Project Card
      </button>
    </div>
  );
}
