'use client';

import { useEffect, useState } from 'react';

export default function AgentApiFlowVisualizer() {
  const [step, setStep] = useState(0);

  const logs = [
    {
      method: 'POST',
      endpoint: '/api/v1/auth/jwt-verify',
      status: '200 OK',
      note: 'Frontend Next.js -> API Gateway connected',
      tag: 'FRONTEND ⇄ API',
    },
    {
      method: 'POST',
      endpoint: '/api/v1/cloudinary/webp-video',
      status: '201 CREATED',
      note: 'Auto WebP compression & video stream ready',
      tag: 'CLOUDINARY',
    },
    {
      method: 'RUN',
      endpoint: 'docker-compose up --build',
      status: 'HEALTHY',
      note: 'Node/Express + MongoDB/MySQL containers live',
      tag: 'DOCKER + CI/CD',
    },
    {
      method: 'AGENT',
      endpoint: 'python_agent.execute_tool()',
      status: 'SOLVED',
      note: 'Autonomous AI Agent Bot orchestrating SaaS logic',
      tag: 'AGENTIC AI BOT',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % logs.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [logs.length]);

  const activeLog = logs[step];

  return (
    <div className="mt-14 w-full max-w-[1040px] mx-auto text-left">
      <div className="card-3d relative overflow-hidden rounded-3xl p-5 sm:p-7 border border-[#d4a373]/30">
        <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#d4a373]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-label text-[11px] text-[#e6b884]">
              LIVE SYSTEM ARCHITECTURE — FRONTEND / API / DOCKER / AGENT BOT
            </span>
          </div>
          <span className="font-mono-label text-[10px] text-[#a8a196]">
            NODE_24.5 // PIPELINE ACTIVE
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-white/10 bg-[#070706]/90 p-4 sm:p-5 overflow-hidden">
              <div className="absolute inset-0 bg-blueprint opacity-60 pointer-events-none" />

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-[#d4a373]/35 bg-[#12110f] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[9px] text-[#e6b884]">
                      01 / CLIENT
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
                  </div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#f6f2ea]">
                    Next.js / React
                  </div>
                  <div className="text-[10.5px] text-[#9c958a]">
                    UI + Web App View
                  </div>
                </div>

                <div className="rounded-xl border border-[#d4a373]/35 bg-[#12110f] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[9px] text-[#e6b884]">
                      02 / API
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
                  </div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#f6f2ea]">
                    REST + JWT/OAuth
                  </div>
                  <div className="text-[10.5px] text-[#9c958a]">
                    Postman Verified
                  </div>
                </div>

                <div className="rounded-xl border border-[#d4a373]/35 bg-[#12110f] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[9px] text-[#e6b884]">
                      03 / SERVER
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
                  </div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#f6f2ea]">
                    Node + Docker
                  </div>
                  <div className="text-[10.5px] text-[#9c958a]">
                    Express / CI-CD
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-400/35 bg-[#0a1512] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[9px] text-emerald-300">
                      04 / MEDIA+DB
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  </div>
                  <div className="mt-1.5 text-[13px] font-semibold text-[#f6f2ea]">
                    Cloudinary + DB
                  </div>
                  <div className="text-[10.5px] text-emerald-200/70">
                    WebP / Video / SQL
                  </div>
                </div>
              </div>

              <div className="relative z-10 my-3 hidden sm:flex items-center justify-between px-6">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-[#d4a373]/20 via-[#e6b884] to-emerald-400/40 relative overflow-hidden rounded-full">
                  <div className="absolute inset-0 w-1/3 bg-white/80 blur-[2px] animate-[marquee_2.2s_linear_infinite]" />
                </div>
              </div>

              <div className="relative z-10 mt-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <div className="sm:col-span-12 rounded-xl border border-purple-400/35 bg-gradient-to-r from-[#130e1d] via-[#0e0d12] to-[#12100d] p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/50 bg-purple-950/60 text-lg shadow-[0_0_20px_rgba(192,132,252,0.25)]">
                      🤖
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-label text-[9px] text-purple-300">
                          05 / AUTONOMOUS AGENT BOT
                        </span>
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-950/60 px-2 py-0.5 font-mono-label text-[8px] text-emerald-300">
                          PYTHON AGENTIC AI
                        </span>
                      </div>
                      <div className="mt-0.5 text-[13.5px] font-semibold text-[#f6f2ea]">
                        Agent Web App Orchestrator — Logic Building, Tool
                        Calling &amp; SaaS Automation
                      </div>
                    </div>
                  </div>
                  <div className="font-mono-label text-[9.5px] text-[#e6b884]">
                    STATE: ORCHESTRATING ↗
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#d4a373]/25 bg-[#090908] p-4 sm:p-5 font-mono text-[12px]">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d4a373]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono-label text-[9px] text-[#e6b884]">
                  AGENT_BOT_LIVE.LOG
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[#d4a373]/30 bg-[#12100e] p-3.5">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="rounded bg-[#d4a373]/20 px-2 py-0.5 text-[#f0c9a3] font-semibold">
                    {activeLog.method}
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    {activeLog.status}
                  </span>
                </div>
                <div className="mt-2 text-[13px] font-semibold text-white break-all">
                  {activeLog.endpoint}
                </div>
                <div className="mt-1.5 text-[11.5px] text-[#b8b1a5]">
                  {activeLog.note}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                  <span className="font-mono-label text-[9px] text-[#e6b884]">
                    {activeLog.tag}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                {logs.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStep(idx)}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      step === idx
                        ? 'bg-[#e6b884] shadow-[0_0_10px_#e6b884]'
                        : 'bg-white/10 hover:bg-white/25'
                    }`}
                    aria-label={`Show log ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
