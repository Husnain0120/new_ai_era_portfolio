'use client';

import { INITIAL_SKILLS, SKILLS_KEY, uid } from '@/lib/dashboard-data';
import type { SkillCardData } from '@/lib/dashboard-types';
import { useEffect, useState } from 'react';
import SkillCard from './SkillCard';

export default function SkillsPanel() {
  const [skills, setSkills] = useState<SkillCardData[]>(INITIAL_SKILLS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<SkillCardData | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SKILLS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSkills(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const persist = (next: SkillCardData[]) => {
    try {
      localStorage.setItem(SKILLS_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const startEdit = (s: SkillCardData) => {
    setEditingId(s.id);
    setDraft({
      ...s,
      items: [...s.items],
      links: s.links.map(l => ({ ...l })),
    });
  };

  const cancelEdit = () => {
    if (editingId && draft) {
      const original = skills.find(s => s.id === editingId);
      if (original && original.title === 'New Skill Card') {
        const cleaned = skills.filter(s => s.id !== editingId);
        setSkills(cleaned);
        persist(cleaned);
      }
    }
    setEditingId(null);
    setDraft(null);
  };

  const save = () => {
    if (!draft) return;
    const next = skills.map(s => (s.id === draft.id ? draft : s));
    setSkills(next);
    persist(next);
    setEditingId(null);
    setDraft(null);
  };

  const remove = (id: string) => {
    const next = skills.filter(s => s.id !== id);
    setSkills(next);
    persist(next);
    if (editingId === id) {
      setEditingId(null);
      setDraft(null);
    }
  };

  const add = () => {
    const newId = uid();
    const fresh: SkillCardData = {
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
    setSkills(prev => [...prev, fresh]);
    setEditingId(newId);
    setDraft({ ...fresh });
  };

  const patch = (p: Partial<SkillCardData>) => {
    setDraft(prev => (prev ? { ...prev, ...p } : prev));
  };

  const viewSkills = skills.map(s => (editingId === s.id && draft ? draft : s));

  return (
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
          From React/Next.js interfaces and Cloudinary WebP/Video pipelines to
          Dockerized Node backends and Python Agentic AI.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {viewSkills.map(s => (
          <SkillCard
            key={s.id}
            skill={s}
            editing={editingId === s.id}
            onEdit={() => startEdit(s)}
            onSave={save}
            onCancel={cancelEdit}
            onDelete={() => remove(s.id)}
            onChange={patch}
          />
        ))}
      </div>

      <button
        onClick={add}
        className="mt-6 w-full rounded-2xl border border-dashed border-[#e6b884]/45 bg-[#e6b884]/[0.04] px-4 py-5 text-[13px] font-semibold text-[#e6b884] transition-all hover:bg-[#e6b884]/15"
      >
        + Add New Skill Card
      </button>
    </div>
  );
}
