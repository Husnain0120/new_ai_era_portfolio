'use client';

import { useEffect, useState } from 'react';

interface IntroScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'INITIALIZING MERN CORE // NEXT.JS 16',
  'MOUNTING REST + JWT/OAUTH GATEWAY',
  'CONNECTING CLOUDINARY WEBP / VIDEO',
  'DOCKER CONTAINERS & CI/CD HEALTHY',
  'PYTHON AGENTIC AI ORCHESTRATOR READY',
  'WELCOME — ACCESS GRANTED',
];

const WELCOME_PHASES = [
  {
    eyebrow: 'WELCOME TO MY PORTFOLIO',
    line1: 'Thanks for unlocking',
    line2: 'my abilities.',
    italic: 'Let’s build something great.',
  },
  {
    eyebrow: 'FULL-STACK ENGINEERING',
    line1: 'MERN • Next.js • Docker',
    line2: 'Cloudinary • CI/CD',
    italic: 'Scalable SaaS, production ready.',
  },
  {
    eyebrow: 'INTELLIGENT SYSTEMS',
    line1: 'Python • Agentic AI',
    line2: 'Logic • Automation',
    italic: 'Turning complex problems into clarity.',
  },
  {
    eyebrow: 'ACCESS GRANTED',
    line1: 'Muhammad Husnain',
    line2: 'Rashid',
    italic: 'Software & Web Developer.',
  },
];

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);

  const triggerExit = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      onComplete();
    }, 650);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const duration = 5000; // 5 seconds
    const start = performance.now();

    let rafId: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      const nextLog = Math.min(
        Math.floor((pct / 100) * BOOT_LOGS.length),
        BOOT_LOGS.length - 1
      );
      setLogIndex(nextLog);

      const nextPhase = Math.min(
        Math.floor((pct / 100) * WELCOME_PHASES.length),
        WELCOME_PHASES.length - 1
      );
      setPhaseIndex(nextPhase);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            document.body.style.overflow = '';
            onComplete();
          }, 650);
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerExit();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const phase = WELCOME_PHASES[phaseIndex];

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505] text-[#f6f2ea] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting
          ? 'opacity-0 scale-[1.04] pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      <style jsx global>{`
        @keyframes introFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        @keyframes introFadeUp {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes introPulseRing {
          0% {
            transform: scale(0.95);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.15;
          }
          100% {
            transform: scale(0.95);
            opacity: 0.5;
          }
        }
      `}</style>

      {/* Optional background video (falls back gracefully if not present) */}
      {hasVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          onError={() => setHasVideo(false)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen"
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>
      )}

      {/* Blueprint grid + warm bronze ambient */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" />
      <div className="pointer-events-none absolute h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(212,163,115,0.24)_0%,rgba(180,110,50,0.06)_50%,transparent_72%)] blur-3xl animate-pulse-glow" />

      {/* Top Bar: Brand + Skip */}
      <div className="absolute top-6 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10">
        <div className="font-mono-label text-[11px] text-[#e6b884]">
          PORTFOLIO // 2025
        </div>

        <button
          type="button"
          onClick={triggerExit}
          className="glass-pill group flex items-center gap-2.5 rounded-full border border-[#e6b884]/45 bg-[#e6b884]/10 px-4 py-2 text-[12px] font-semibold tracking-wide text-[#f6f2ea] hover:bg-[#e6b884] hover:text-black transition-all active:scale-95"
        >
          <span>Skip Intro</span>
          <span className="transition-transform group-hover:translate-x-0.5">
            ↗
          </span>
        </button>
      </div>

      {/* Center Stage */}
      <div className="relative z-20 flex w-full max-w-[920px] flex-col items-center justify-center px-6 text-center">
        {/* 3D Rotating Bronze Emblem */}
        <div className="relative mb-7 flex h-32 w-32 md:h-40 md:w-40 items-center justify-center [perspective:700px]">
          <div
            className="absolute inset-0 rounded-full border border-[#d4a373]/35"
            style={{
              transform: `rotateX(${18 + progress * 0.35}deg) rotateZ(${progress * 2.2}deg)`,
            }}
          />
          <div
            className="absolute h-[82%] w-[82%] rounded-full border border-[#e6b884]/60 shadow-[0_0_35px_rgba(230,184,132,0.25)]"
            style={{
              transform: `rotateX(${-22 - progress * 0.25}deg) rotateZ(${-progress * 2.8}deg)`,
            }}
          />
          <div
            className="absolute h-[58%] w-[58%] border border-[#d4a373]/80"
            style={{
              transform: `rotate(${45 + progress * 1.5}deg) scale(${1 + progress * 0.0012})`,
            }}
          />
          <div className="h-3.5 w-3.5 rounded-full bg-[#e6b884] shadow-[0_0_28px_#e6b884]" />
          <div
            className="pointer-events-none absolute inset-[-12px] rounded-full border border-[#e6b884]/20"
            style={{ animation: 'introPulseRing 3.2s ease-in-out infinite' }}
          />
        </div>

        {/* Eyebrow */}
        <div
          key={`eyebrow-${phaseIndex}`}
          className="font-mono-label text-[10px] md:text-[11px] text-[#e6b884] tracking-[0.22em]"
          style={{
            animation: 'introFadeUp 0.55s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          {phase.eyebrow}
        </div>

        {/* Dynamic Welcome Headline */}
        <div
          key={`headline-${phaseIndex}`}
          className="mt-4 flex flex-col items-center"
          style={{ animation: 'introFloat 4.5s ease-in-out infinite' }}
        >
          <h1 className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl leading-[0.96] text-[#f6f2ea]">
            <span
              className="block"
              style={{
                animation: 'introFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
              }}
            >
              {phase.line1}
            </span>
            <span
              className="block text-[#e6b884]"
              style={{
                animation:
                  'introFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.12s both',
              }}
            >
              {phase.line2}
            </span>
          </h1>

          <p
            className="mt-4 text-[15px] md:text-[17px] font-light text-[#cfc8bc] italic font-serif-editorial"
            style={{
              animation:
                'introFadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.24s both',
            }}
          >
            {phase.italic}
          </p>
        </div>

        {/* Live Terminal Boot Log */}
        <div className="mt-7 flex h-7 max-w-full items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#0d0c0b]/90 px-5 font-mono text-[10.5px] md:text-[11px] text-[#c7c0b5]">
          <span className="mr-2 inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
          <span className="truncate tracking-wider">{BOOT_LOGS[logIndex]}</span>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 w-full max-w-[400px]">
          <div className="mb-2 flex items-center justify-between font-mono-label text-[10px] text-[#a8a196]">
            <span>LOADING EXPERIENCE</span>
            <span className="text-[12px] font-semibold text-[#e6b884]">
              {progress}%
            </span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#d4a373] via-[#f0c9a3] to-[#e6b884] shadow-[0_0_14px_#e6b884] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Phase indicator dots */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {WELCOME_PHASES.map((_, idx) => (
              <span
                key={idx}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === phaseIndex
                    ? 'w-7 bg-[#e6b884] shadow-[0_0_10px_#e6b884]'
                    : 'w-2 bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Meta */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-10 font-mono-label text-[10px] text-[#7d786f]">
        <span>RAWALPINDI, PAKISTAN</span>
        <span className="hidden sm:inline">
          PRESS ESC OR CLICK SKIP TO ENTER
        </span>
        <span>EZITECH / BB&amp;IT VU</span>
      </div>
    </div>
  );
}
