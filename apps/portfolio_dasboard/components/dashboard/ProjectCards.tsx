'use client';

import { hasLink } from '@/lib/dashboard-data';
import type { Project } from '@/lib/dashboard-types';
import {
  CardActionBar,
  LabeledInput,
  LabeledTextarea,
  editInputCls,
  editSmallCls,
} from './ui';

type CardProps = {
  project: Project;
  editing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
  onChange: (patch: Partial<Project>) => void;
};

/* ==================== FEATURED PROJECT CARD ==================== */
export function FeaturedProjectCard({
  project,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: CardProps) {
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
        {/* LEFT */}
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
              <LabeledInput
                label="IMAGE PATH / URL"
                value={project.image}
                onChange={v => onChange({ image: v })}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <LabeledInput
                  label="IMAGE BADGE 1"
                  value={project.imageBadge}
                  onChange={v => onChange({ imageBadge: v })}
                />
                <LabeledInput
                  label="IMAGE BADGE 2"
                  value={project.imageBadge2}
                  onChange={v => onChange({ imageBadge2: v })}
                />
              </div>
              <LabeledInput
                label="FOOTER STACK BAR"
                value={project.imageFooter}
                onChange={v => onChange({ imageFooter: v })}
              />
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

        {/* RIGHT */}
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
              <LabeledTextarea
                label="DESCRIPTION"
                value={project.desc}
                onChange={v => onChange({ desc: v })}
                rows={4}
                big
              />
              <LabeledInput
                label="TAGS (comma separated)"
                value={project.tags.join(', ')}
                onChange={v =>
                  onChange({
                    tags: v
                      .split(',')
                      .map(t => t.trim())
                      .filter(Boolean),
                  })
                }
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <LabeledInput
                  label="LIVE URL (optional — hide preview if empty)"
                  value={project.liveUrl}
                  onChange={v => onChange({ liveUrl: v })}
                  placeholder="https://your-app.vercel.app"
                />
                <LabeledInput
                  label="GITHUB URL (optional)"
                  value={project.repoUrl || project.codeUrl}
                  onChange={v => onChange({ repoUrl: v, codeUrl: v })}
                  placeholder="https://github.com/user/repo"
                />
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
export function GridProjectCard({
  project,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onChange,
}: CardProps) {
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
            <LabeledInput
              label="IMAGE PATH / URL"
              value={project.image}
              onChange={v => onChange({ image: v })}
            />
            <LabeledInput
              label="IMAGE BADGE"
              value={project.imageBadge}
              onChange={v => onChange({ imageBadge: v })}
            />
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
          <LabeledTextarea
            label="DESCRIPTION"
            value={project.desc}
            onChange={v => onChange({ desc: v })}
            rows={3}
          />
          <LabeledInput
            label="TAGS (comma separated)"
            value={project.tags.join(', ')}
            onChange={v =>
              onChange({
                tags: v
                  .split(',')
                  .map(t => t.trim())
                  .filter(Boolean),
              })
            }
          />
          <LabeledInput
            label="CODE / GITHUB URL (optional)"
            value={project.codeUrl}
            onChange={v => onChange({ codeUrl: v })}
            placeholder="https://github.com/user/repo"
          />
          <LabeledInput
            label="LIVE URL (optional — deploy link)"
            value={project.liveUrl}
            onChange={v => onChange({ liveUrl: v })}
            placeholder="https://app.vercel.app"
          />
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
