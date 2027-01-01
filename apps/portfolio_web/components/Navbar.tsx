'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Fiverr_svg_icon from './icons/Fiverr_svg_icon';

/* ================= PRO CUSTOM SVG ICONS ================= */
function PlayWaveIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M8 5.25v13.5a1 1 0 001.538.842l10.5-6.75a1 1 0 000-1.684l-10.5-6.75A1 1 0 008 5.25z"
        fill="currentColor"
      />
      <path
        d="M4 9.5v5M2 11v2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MutedSoundIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M11 5L6 9H3a1 1 0 00-1 1v4a1 1 0 001 1h3l5 4V5z"
        fill="currentColor"
      />
      <path
        d="M16 9l5 6M21 9l-5 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EqualizerBars({ active }: { active: boolean }) {
  return (
    <span className="flex items-end gap-[2.5px] h-3.5">
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all ${
          active
            ? 'h-2 animate-[eqBar_0.8s_ease-in-out_infinite]'
            : 'h-1.5 opacity-50'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all ${
          active
            ? 'h-3.5 animate-[eqBar_0.65s_ease-in-out_0.12s_infinite]'
            : 'h-1.5 opacity-50'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all ${
          active
            ? 'h-2.5 animate-[eqBar_0.75s_ease-in-out_0.24s_infinite]'
            : 'h-1.5 opacity-50'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all ${
          active
            ? 'h-3 animate-[eqBar_0.7s_ease-in-out_0.36s_infinite]'
            : 'h-1.5 opacity-50'
        }`}
      />
    </span>
  );
}

export default function Navbar() {
  const [activeNav, setActiveNav] = useState<string>('About');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBlocked, setIsBlocked] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userStoppedRef = useRef(false);

  const navItems = [
    { label: 'Projects', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
  ];

  /* ================= AUTOPLAY + MUTED FALLBACK + INSTANT UNLOCK ================= */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    const rafCleanup: (() => void) | null = null;

    const tryUnmutedAutoplay = async () => {
      if (userStoppedRef.current) return;
      try {
        audio.muted = false;
        audio.volume = 0.45;
        await audio.play();
        setIsPlaying(true);
        setIsBlocked(false);
      } catch {
        // Browser blocked unmuted autoplay — start muted immediately (allowed by browsers)
        try {
          audio.muted = true;
          audio.volume = 0;
          await audio.play();
          // Audio is running muted; wait for first gesture to unmute
          setIsBlocked(true);
          setIsPlaying(false);
          attachInstantUnlock();
        } catch {
          // Even muted autoplay failed; attach unlock
          attachInstantUnlock();
        }
      }
    };

    const unlockAudio = async () => {
      if (userStoppedRef.current) return;
      try {
        audio.muted = false;
        audio.volume = 0.45;
        if (audio.paused) {
          await audio.play();
        }
        setIsPlaying(true);
        setIsBlocked(false);
        cleanupUnlockListeners();
      } catch {
        // still blocked
      }
    };

    const events = [
      'pointerdown',
      'touchstart',
      'click',
      'keydown',
      'wheel',
      'scroll',
      'mousemove',
    ];

    const cleanupUnlockListeners = () => {
      events.forEach(ev => window.removeEventListener(ev, unlockAudio, true));
    };

    const attachInstantUnlock = () => {
      events.forEach(ev =>
        window.addEventListener(ev, unlockAudio, {
          capture: true,
          passive: true,
        })
      );
    };

    // Try immediately + after metadata loads
    tryUnmutedAutoplay();
    const onCanPlay = () => {
      if (!userStoppedRef.current && audio.paused) {
        tryUnmutedAutoplay();
      }
    };
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('loadeddata', onCanPlay);

    // Also retry once after short delay in case source loads slowly
    const t1 = setTimeout(() => {
      if (!userStoppedRef.current && audio.paused) {
        tryUnmutedAutoplay();
      }
    }, 250);

    return () => {
      clearTimeout(t1);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('loadeddata', onCanPlay);
      cleanupUnlockListeners();
      if (rafCleanup) rafCleanup();
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.muted) {
      userStoppedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userStoppedRef.current = false;
    try {
      audio.muted = false;
      audio.volume = 0.45;
      await audio.play();
      setIsPlaying(true);
      setIsBlocked(false);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <style jsx global>{`
        @keyframes eqBar {
          0%,
          100% {
            transform: scaleY(0.4);
          }
          50% {
            transform: scaleY(1);
          }
        }
      `}</style>

      {/* Background Audio */}
      <audio
        ref={audioRef}
        loop
        autoPlay
        playsInline
        preload="auto"
        className="hidden"
        onPlay={() => {
          if (!audioRef.current?.muted) setIsPlaying(true);
        }}
        onPause={() => {
          if (userStoppedRef.current) setIsPlaying(false);
        }}
        onVolumeChange={() => {
          const a = audioRef.current;
          if (a) setIsPlaying(!a.paused && !a.muted);
        }}
      >
        <source src="/music.mp3" type="audio/mpeg" />
        <source src="/blackinblack.mp3" type="audio/mpeg" />
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>

      <nav className="navbar-glass-compact mx-auto flex max-w-[980px] items-center justify-between backdrop-blur-sm rounded-full px-5 py-2.5 md:px-6 md:py-3">
        <Link
          href="#"
          onClick={() => setActiveNav('Home')}
          className="font-serif-editorial text-[16px] sm:text-[18px] md:text-[20px] tracking-tight text-[#f5f2eb] hover:text-[#e6b884] transition-colors whitespace-nowrap"
        >
          Muhammad Husnain Rashid
        </Link>

        <div className="hidden lg:flex items-center gap-1.5">
          {navItems.map(item => {
            const isActive = activeNav === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveNav(item.label)}
                className={`relative flex flex-col items-center justify-center rounded-xl px-3 py-1.5 text-[12.5px] font-medium transition-all ${
                  isActive
                    ? 'bg-white/[0.08] text-[#ffffff]'
                    : 'text-[#b8b2a6] hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`mt-0.5 h-1 w-1 rounded-full bg-[#e6a25c] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}

          {/* Socials */}
          <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-white/10">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#c7c0b5] hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#c7c0b5] hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="https://www.fiverr.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Fiverr"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1dbf73]/35 bg-[#1dbf73]/10 text-[#1dbf73] hover:bg-[#1dbf73] hover:text-black transition-all"
            >
              <Fiverr_svg_icon />
            </Link>
          </div>

          {/* PRO ICON-ONLY MUSIC BUTTON (Desktop) */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={
              isPlaying ? 'Stop background music' : 'Play background music'
            }
            title={
              isPlaying
                ? 'Stop Music'
                : isBlocked
                  ? 'Tap / Scroll to enable music'
                  : 'Play Music'
            }
            className={`group relative ml-2 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 active:scale-90 ${
              isPlaying
                ? 'border-[#e6b884]/80 bg-gradient-to-br from-[#e6b884]/30 via-[#d4a373]/15 to-transparent text-[#f5dfc3] shadow-[0_0_20px_rgba(230,184,132,0.35)] hover:shadow-[0_0_28px_rgba(230,184,132,0.55)]'
                : isBlocked
                  ? 'border-[#e6b884]/60 bg-[#e6b884]/10 text-[#e6b884] animate-pulse'
                  : 'border-white/15 bg-white/[0.04] text-[#c7c0b5] hover:border-[#e6b884]/60 hover:text-[#e6b884] hover:bg-[#e6b884]/10'
            }`}
          >
            {isPlaying ? (
              <>
                <EqualizerBars active={true} />
                <span className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#e6b884]/40 animate-ping opacity-30" />
              </>
            ) : isBlocked ? (
              <MutedSoundIcon className="w-4 h-4" />
            ) : (
              <PlayWaveIcon className="w-4 h-4 translate-x-[0.5px]" />
            )}
          </button>

          <Link
            href="#contact"
            className="ml-1.5 flex items-center gap-2 rounded-xl border border-white/25 bg-gray-300/20 px-3.5 py-2 text-[12.5px] font-medium text-[#f6f2ea] hover:border-[#e6b884] hover:bg-[#e6b884] hover:text-black transition-all whitespace-nowrap"
          >
            <span>Let&apos;s talk</span>
            <span className="text-sm">↗</span>
          </Link>
        </div>

        {/* Mobile Right Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={
              isPlaying ? 'Stop background music' : 'Play background music'
            }
            className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-90 ${
              isPlaying
                ? 'border-[#e6b884]/80 bg-[#e6b884]/20 text-[#f5dfc3] shadow-[0_0_14px_rgba(230,184,132,0.35)]'
                : isBlocked
                  ? 'border-[#e6b884]/60 bg-[#e6b884]/10 text-[#e6b884] animate-pulse'
                  : 'border-white/20 bg-white/[0.06] text-[#c7c0b5]'
            }`}
          >
            {isPlaying ? (
              <>
                <EqualizerBars active={true} />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_8px_#e6b884]" />
              </>
            ) : isBlocked ? (
              <MutedSoundIcon className="w-3.5 h-3.5" />
            ) : (
              <PlayWaveIcon className="w-3.5 h-3.5 translate-x-[0.5px]" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-[#f6f2ea]"
          >
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            <span>{mobileMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="navbar-glass-compact backdrop-blur-md mx-auto mt-2 max-w-[980px] rounded-2xl p-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map(item => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.label);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 text-[14px] font-medium text-[#e2dcd0] hover:bg-white/[0.06] hover:text-white"
              >
                <span>{item.label}</span>
                <span className="text-[#e6b884]">↗</span>
              </Link>
            ))}

            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#e2dcd0]"
                >
                  <GithubIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#e2dcd0]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="https://www.fiverr.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1dbf73]/40 bg-[#1dbf73]/15 text-[#1dbf73]"
                >
                  <Fiverr_svg_icon />
                </Link>
              </div>

              <button
                type="button"
                onClick={toggleMusic}
                aria-label={
                  isPlaying ? 'Stop background music' : 'Play background music'
                }
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all active:scale-90 ${
                  isPlaying
                    ? 'border-[#e6b884]/80 bg-gradient-to-br from-[#e6b884]/30 to-transparent text-[#f5dfc3] shadow-[0_0_18px_rgba(230,184,132,0.4)]'
                    : isBlocked
                      ? 'border-[#e6b884]/60 bg-[#e6b884]/10 text-[#e6b884] animate-pulse'
                      : 'border-white/20 bg-white/[0.05] text-[#c7c0b5]'
                }`}
              >
                {isPlaying ? (
                  <>
                    <EqualizerBars active={true} />
                    <span className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#e6b884]/40 animate-ping opacity-30" />
                  </>
                ) : isBlocked ? (
                  <MutedSoundIcon className="w-4 h-4" />
                ) : (
                  <PlayWaveIcon className="w-4 h-4 translate-x-[0.5px]" />
                )}
              </button>
            </div>

            <div className="mt-1 flex items-center justify-end border-t border-white/10 pt-3">
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#e6b884]/50 bg-[#e6b884]/15 px-4 py-2 text-[13px] font-semibold text-[#f6f2ea]"
              >
                Let&apos;s talk ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
