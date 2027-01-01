'use client';

import React from 'react';

export const editInputCls =
  'w-full rounded-lg border border-[#e6b884]/40 bg-[#141210] px-2.5 py-1.5 text-[13px] text-[#f6f2ea] outline-none focus:border-[#e6b884]';

export const editSmallCls =
  'w-full rounded-lg border border-[#e6b884]/30 bg-[#141210] px-2 py-1 font-mono text-[10px] text-[#f6f2ea] outline-none focus:border-[#e6b884]';

export function ActionBtn({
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

export function CardActionBar({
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

export function LabeledInput({
  label,
  value,
  onChange,
  placeholder,
  big = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  big?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
        {label}
      </span>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={big ? editInputCls : editSmallCls}
      />
    </label>
  );
}

export function LabeledTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  big = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  big?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono-label text-[9px] text-[#9c958a]">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${big ? editInputCls : editSmallCls} resize-none leading-relaxed`}
      />
    </label>
  );
}
