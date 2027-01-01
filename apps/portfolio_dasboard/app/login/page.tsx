'use client';

import { DEMO_EMAIL, DEMO_PASSWORD, isLoggedIn, login } from '@/lib/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 5.2A10.6 10.6 0 0112 5c6 0 9.5 7 9.5 7a17 17 0 01-3.2 4.2M6.4 6.9A17.4 17.4 0 002.5 12s3.5 7 9.5 7a10.6 10.6 0 004.1-.8"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isLoggedIn()) router.replace('/');
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);

    // Fake delay for pro feel
    setTimeout(() => {
      const ok = login(email, password);
      if (ok) {
        router.replace('/');
      } else {
        setError('Invalid email or password. Try the demo credentials below.');
        setSubmitting(false);
      }
    }, 700);
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  return (
    <main className="min-h-screen bg-[#050505] text-[#f6f2ea]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* LEFT — Branding */}
        <div className="relative hidden overflow-hidden border-r border-white/10 lg:flex lg:flex-col lg:justify-between">
          {/* Blueprint grid */}
          <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at top left, rgba(230,184,132,0.18), transparent 60%)',
            }}
          />

          {/* Top */}
          <div className="relative z-10 p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6b884]/50 bg-[#e6b884]/15 font-serif-editorial text-[16px] text-[#e6b884]">
                M
              </div>
              <div>
                <p className="font-mono-label text-[10px] tracking-widest text-[#e6b884]">
                  PORTFOLIO // CONTROL CENTER
                </p>
                <p className="text-[12px] text-[#a8a196]">
                  Muhammad Husnain Rashid
                </p>
              </div>
            </div>
          </div>

          {/* Center */}
          <div className="relative z-10 px-10">
            <p className="font-mono-label text-[11px] tracking-widest text-[#e6b884]">
              02 / AUTHORIZED ACCESS
            </p>
            <h1 className="mt-3 font-serif-editorial text-[64px] leading-[0.95] text-[#f6f2ea]">
              Welcome
              <br />
              back.
              <span className="block italic text-[#e6b884]">
                Let&apos;s build.
              </span>
            </h1>
            <p className="mt-5 max-w-[420px] text-[14px] leading-relaxed text-[#b8b2a6]">
              Edit projects, swap images, tune skills, and push changes live to
              the portfolio — all from one focused dashboard.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                'Inline edit — no page reloads',
                'Live Preview buttons only appear when deployed',
                'Auto-saves to browser localStorage',
              ].map(f => (
                <li
                  key={f}
                  className="flex items-start gap-3 text-[12.5px] text-[#c7c0b5]"
                >
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6b884]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom */}
          <div className="relative z-10 p-10">
            <div className="flex items-center justify-between border-t border-white/10 pt-5 font-mono-label text-[10px] text-[#7d786f]">
              <span>RAWALPINDI, PK — 2025</span>
              <span>SECURE SESSION · v1.0</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Form */}
        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-[420px]">
            {/* Mobile branding */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e6b884]/50 bg-[#e6b884]/15 font-serif-editorial text-[16px] text-[#e6b884]">
                M
              </div>
              <div>
                <p className="font-mono-label text-[10px] tracking-widest text-[#e6b884]">
                  PORTFOLIO // CONTROL CENTER
                </p>
                <p className="text-[12px] text-[#a8a196]">
                  Muhammad Husnain Rashid
                </p>
              </div>
            </div>

            {/* Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0b0a09]/85 p-6 sm:p-8">
              <div className="mb-6">
                <p className="font-mono-label text-[10.5px] tracking-widest text-[#e6b884]">
                  SIGN IN
                </p>
                <h2 className="mt-1.5 font-serif-editorial text-[28px] leading-none">
                  Access Dashboard
                </h2>
                <p className="mt-2 text-[12.5px] text-[#9c958a]">
                  Enter your credentials to manage the portfolio.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <label className="block">
                  <span className="mb-1.5 block font-mono-label text-[10px] text-[#9c958a]">
                    EMAIL
                  </span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[13px] text-[#f6f2ea] outline-none transition-colors placeholder:text-[#5c5852] focus:border-[#e6b884]/60"
                    required
                  />
                </label>

                {/* Password */}
                <label className="block">
                  <span className="mb-1.5 flex items-center justify-between font-mono-label text-[10px] text-[#9c958a]">
                    <span>PASSWORD</span>
                    <button
                      type="button"
                      onClick={() =>
                        alert('Demo only — use the credentials below.')
                      }
                      className="text-[10px] text-[#e6b884] hover:text-[#f0c9a3]"
                    >
                      Forgot?
                    </button>
                  </span>
                  <div className="relative">
                    <input
                      type={showPwd ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 pr-11 text-[13px] text-[#f6f2ea] outline-none transition-colors placeholder:text-[#5c5852] focus:border-[#e6b884]/60"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd(v => !v)}
                      aria-label={showPwd ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9c958a] transition-colors hover:text-[#e6b884]"
                    >
                      {showPwd ? (
                        <EyeOffIcon className="h-4 w-4" />
                      ) : (
                        <EyeIcon className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </label>

                {/* Remember */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[12px] text-[#c7c0b5]">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={e => setRemember(e.target.checked)}
                      className="accent-[#e6b884]"
                    />
                    Remember me
                  </label>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-300">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[#e6b884]/50 bg-gradient-to-r from-[#e6b884] to-[#d4a373] px-4 py-3 text-[13px] font-semibold text-black transition-all hover:shadow-[0_0_24px_rgba(230,184,132,0.4)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In
                      <span className="transition-transform group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="font-mono-label text-[9.5px] tracking-widest text-[#7d786f]">
                  DEMO CREDENTIALS
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              {/* Demo creds */}
              <div className="rounded-xl border border-[#e6b884]/30 bg-[#e6b884]/[0.06] p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="font-mono-label text-[9.5px] tracking-wider text-[#e6b884]">
                      EMAIL
                    </p>
                    <p className="truncate font-mono text-[11.5px] text-[#f6f2ea]">
                      {DEMO_EMAIL}
                    </p>
                    <p className="font-mono-label text-[9.5px] tracking-wider text-[#e6b884]">
                      PASSWORD
                    </p>
                    <p className="font-mono text-[11.5px] text-[#f6f2ea]">
                      {DEMO_PASSWORD}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={fillDemo}
                    className="shrink-0 rounded-full border border-[#e6b884]/50 bg-[#e6b884]/15 px-3 py-1.5 text-[10.5px] font-semibold text-[#f0c9a3] hover:bg-[#e6b884] hover:text-black transition-all"
                  >
                    Autofill
                  </button>
                </div>
              </div>

              {/* Back */}
              <div className="mt-6 text-center">
                <Link
                  href="/"
                  className="font-mono-label text-[10.5px] tracking-widest text-[#9c958a] hover:text-[#e6b884] transition-colors"
                >
                  ← BACK TO PORTFOLIO
                </Link>
              </div>
            </div>

            {/* Footer */}
            <p className="mt-5 text-center font-mono-label text-[9.5px] tracking-widest text-[#5c5852]">
              FRONTEND-ONLY DEMO AUTH · NO BACKEND
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
