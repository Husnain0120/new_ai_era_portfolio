'use client';

import { ACCENTS } from '@/lib/dashboard-data';
import type { SkillAccent, SkillCardData } from '@/lib/dashboard-types';
import {
  CardActionBar,
  LabeledInput,
  LabeledTextarea,
  editInputCls,
  editSmallCls,
} from './ui';

export default function SkillCard({
  skill,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: {
  skill: SkillCardData;
  editing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onChange: (patch: Partial<SkillCardData>) => void;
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
          <LabeledTextarea
            label="DESCRIPTION (profile card only)"
            value={skill.desc}
            onChange={v => onChange({ desc: v })}
            rows={2}
          />
          <LabeledInput
            label="ITEMS (comma separated)"
            value={skill.items.join(', ')}
            onChange={v =>
              onChange({
                items: v
                  .split(',')
                  .map(t => t.trim())
                  .filter(Boolean),
              })
            }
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
          <LabeledTextarea
            label="LINKS (Label|URL per line)"
            value={skill.links.map(l => `${l.label}|${l.url}`).join('\n')}
            onChange={v =>
              onChange({
                links: v
                  .split('\n')
                  .map(line => line.split('|'))
                  .filter(parts => parts[0]?.trim())
                  .map(parts => ({
                    label: parts[0].trim(),
                    url: (parts[1] || '#').trim(),
                  })),
              })
            }
            rows={3}
            placeholder={'GitHub|https://github.com'}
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
