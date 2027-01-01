'use client';

import ProjectsPanel from '@/components/dashboard/ProjectsPanel';
import Sidebar from '@/components/dashboard/Sidebar';
import SkillsPanel from '@/components/dashboard/SkillsPanel';
import { DEMO_EMAIL, isLoggedIn, logout } from '@/lib/auth';
import type { TabKey } from '@/lib/dashboard-types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<TabKey>('projects');

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace('/login');
    } else {
      setReady(true);
    }
  }, [router]);

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505]">
        <span className="font-mono-label text-[11px] tracking-widest text-[#9c958a]">
          CHECKING SESSION...
        </span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-[#f6f2ea] selection:bg-[#d4a373] selection:text-black">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono-label text-[11px] text-[#e6b884]">
              CONTROL CENTER // {DEMO_EMAIL}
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
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#e6b884]/50 bg-[#e6b884]/15 px-4 py-2 text-[12.5px] font-semibold hover:bg-[#e6b884] hover:text-black transition-all"
            >
              Open Portfolio ↗
            </a>
            <button
              onClick={handleLogout}
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-[12.5px] font-semibold text-red-400 hover:bg-red-500/20 transition-all"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
          <Sidebar active={tab} onChange={setTab} />

          <div>
            {tab === 'projects' && <ProjectsPanel />}
            {tab === 'skills' && <SkillsPanel />}
          </div>
        </div>

        <footer className="mt-8 border-t border-white/10 pt-4 text-center font-mono-label text-[10.5px] text-[#7d786f]">
          MODULAR DASHBOARD · SIDEBAR + CARDS + PANELS · SAVED TO LOCALSTORAGE
        </footer>
      </div>
    </main>
  );
}
