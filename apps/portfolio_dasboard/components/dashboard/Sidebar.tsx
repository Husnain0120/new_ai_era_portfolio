'use client';

import type { TabDef, TabKey } from '@/lib/dashboard-types';

export const DASHBOARD_TABS: TabDef[] = [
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

export default function Sidebar({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  return (
    <aside className="lg:sticky lg:top-6 lg:h-fit">
      <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-2 lg:flex-col lg:overflow-visible">
        {DASHBOARD_TABS.map(t => {
          const isActive = active === t.key;
          const disabled = !t.enabled;
          return (
            <button
              key={t.key}
              disabled={disabled}
              onClick={() => !disabled && onChange(t.key)}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-all lg:w-full ${
                isActive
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
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
              )}
              {disabled && <span className="text-[10px]">🔒</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
