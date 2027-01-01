'use client';

import { useState } from 'react';
import { useReveal } from './PortfolioUtils';

type AboutTab = 'Adapt' | 'Learn' | 'Build';

type Chapter = {
  id: string;
  label: string;
  status: 'past' | 'open';
  company: string;
  monogram: string;
  role: string;
  period: string;
  location: string;
  note: string;
};

export default function About() {
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTab>('Adapt');
  const aboutReveal = useReveal<HTMLDivElement>();

  const chapters: Chapter[] = [
    {
      id: 'ch-01',
      label: 'CHAPTER 01',
      status: 'past',
      company: 'EZITECH',
      monogram: 'EZ',
      role: 'MERN Stack Developer — Intern',
      period: 'MAR 2025 – MAY 2025',
      location: 'Rawalpindi, Pakistan',
      note: 'Where the foundations were laid. Shipped my first production modules, learned the weight of a clean API, and discovered that shipping beats perfection.',
    },
    {
      id: 'ch-02',
      label: 'CHAPTER 02',
      status: 'open',
      company: 'Your Company',
      monogram: '?',
      role: 'Software / Full-Stack Engineer — First Professional Role',
      period: 'FORTHCOMING',
      location: 'Remote / Onsite',
      note: 'A blank page, kept open with respect. Ready to bring curiosity, a fast-learning mindset, and a folder of shipped projects.',
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-36 bg-blueprint">
      <div
        ref={aboutReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          aboutReveal.visible ? 'reveal-show' : ''
        }`}
      >
        {/* Header strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">
            01 / THE PERSON BEHIND THE WORK
          </span>
          <span>BB&amp;IT UNDERGRADUATE — VIRTUAL UNIVERSITY OF PAKISTAN</span>
        </div>

        {/* Main grid */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 items-start">
          {/* LEFT */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="font-mono-label text-[11px] text-[#a8a196] mb-6">
              CORE DISCIPLINE — LOGIC, ARCHITECTURE &amp; INNOVATION
            </div>

            {/* Visual */}
            <div className="relative flex h-[280px] w-full items-center justify-center rounded-2xl border border-[#d4a373]/25 bg-[#0b0a09]/90 overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,150,100,0.18),transparent_70%)]" />
              <div className="relative flex items-center justify-center [perspective:600px]">
                {[0, 1, 2, 3, 4].map(i => (
                  <div
                    key={i}
                    className="absolute border border-[#d4a373]/70 transition-transform duration-700 group-hover:rotate-45"
                    style={{
                      width: `${165 - i * 28}px`,
                      height: `${165 - i * 28}px`,
                      transform: `rotate(${i * 6}deg) rotateX(18deg)`,
                      opacity: 1 - i * 0.15,
                      boxShadow: '0 0 22px rgba(200,150,100,0.24)',
                    }}
                  />
                ))}
                <div className="h-3.5 w-3.5 rounded-full bg-[#d4a373] shadow-[0_0_24px_#d4a373]" />
              </div>
              <div className="absolute bottom-4 left-5 font-mono-label text-[10px] text-[#a8a196]">
                LOGIC / SCALABILITY / AGENTIC AI
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 w-full">
              <div className="font-mono-label text-[10px] text-[#a8a196] mb-2.5">
                WHAT I BRING TO THE TABLE
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0d0c0b] p-2">
                {(['Adapt', 'Learn', 'Build'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveAboutTab(tab)}
                    className={`rounded-lg py-2.5 text-[14px] font-semibold transition-all ${
                      activeAboutTab === tab
                        ? 'bg-[#eae4d7] text-black shadow-md'
                        : 'text-[#b8b1a5] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#d4a373]/25 bg-[#0c0b0a]/85 p-6">
                <h4 className="font-serif-editorial text-2xl md:text-3xl text-[#f6f2ea]">
                  {activeAboutTab === 'Adapt' && 'Fast to fit. Quick to stand.'}
                  {activeAboutTab === 'Learn' && 'Reads fast. Ships faster.'}
                  {activeAboutTab === 'Build' && 'Idea → structure → shipped.'}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c2bcb0]">
                  {activeAboutTab === 'Adapt' &&
                    'New stack, new codebase, new team rhythm — I move in, read the room, and get productive without a long ramp-up.'}
                  {activeAboutTab === 'Learn' &&
                    'I ask sharp questions, break problems down, and turn unknowns into features — because projects taught me that fear of looking slow costs more than learning out loud.'}
                  {activeAboutTab === 'Build' &&
                    'From Next.js/React frontends to Node/Express APIs, Cloudinary WebP/Video uploads, Docker deployments, and Postman-tested REST APIs.'}
                </p>
                <a
                  href="#work"
                  className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#e6b884] hover:text-white transition-colors"
                >
                  Explore the projects <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7 lg:pl-10 pt-2">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.05] text-[#f6f2ea]">
              The internship ended.
              <br />
              <span className="italic text-[#e6b884]">The journey begins.</span>
            </h2>

            <div className="mt-8 max-w-[620px] space-y-6 text-[16px] md:text-[17px] leading-relaxed text-[#c9c2b6]">
              <p>
                I&apos;m a motivated BB&amp;IT undergraduate at Virtual
                University of Pakistan. I&apos;ve completed a 3-month MERN Stack
                internship at{' '}
                <span className="text-[#f6f2ea] font-semibold">
                  EZITECH, Rawalpindi
                </span>{' '}
                — my first real taste of shipping code that matters — and built
                a handful of projects since.
              </p>
              <p>
                I haven&apos;t taken a professional role yet. That&apos;s the
                honest part. What I bring is a{' '}
                <span className="text-[#f6f2ea] font-semibold">
                  fast-learning mindset, adaptability
                </span>
                , and a folder of real projects — React.js, Next.js, TypeScript,
                Node.js, Express.js, MongoDB/MySQL, Cloudinary WebP &amp; video
                pipelines, Docker, CI/CD, Postman, and Agentic AI in Python.
              </p>
              <p>
                I don&apos;t pretend to know everything. I read docs, break
                problems, ask sharp questions, and turn unknowns into shipped
                features. I&apos;m looking for the right team to kickstart the
                next chapter with.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-6">
              <a
                href="#journey"
                className="inline-flex items-center gap-2 border-b border-[#d4a373]/60 pb-1.5 text-[15px] font-semibold text-[#f6f2ea] hover:text-[#e6b884] transition-all"
              >
                Read my journey <span>↗</span>
              </a>
              <a
                href="mailto:muhammadhusnainrashid.bs@gmail.com"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#e6b884] hover:text-white"
              >
                muhammadhusnainrashid.bs@gmail.com
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-8 border-t border-white/[0.08] pt-7 font-mono-label text-[11px] text-[#a8a196]">
              <span>EZITECH — MERN INTERN (MAR–MAY 2025)</span>
              <span>KAHUTA / RAWALPINDI, PK</span>
              <span>ENGLISH / URDU / PUNJABI</span>
            </div>
          </div>
        </div>

        {/* CHAPTERS SECTION */}
        <div className="mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono-label text-[11px] text-[#a8a196]">
            <span className="text-[#e6b884]">CHAPTERS — SO FAR &amp; NEXT</span>
            <span>ONE IN THE BOOKS — ONE PAGE WAITING</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {chapters.map(ch => {
              const past = ch.status === 'past';
              return (
                <article
                  key={ch.id}
                  className={`relative overflow-hidden rounded-2xl p-6 ${
                    past
                      ? 'border border-[#d4a373]/30 bg-[#0c0b0a]/85'
                      : 'border border-dashed border-white/15 bg-transparent'
                  }`}
                >
                  {/* Nostalgic warm glow for past */}
                  {past && (
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.06]"
                      style={{
                        background:
                          'radial-gradient(circle at 20% 20%, #e6b884, transparent 65%)',
                      }}
                    />
                  )}

                  <div className="relative">
                    {/* Label row */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono-label text-[10px] tracking-wider text-[#e6b884]">
                        {ch.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono-label text-[9.5px] ${
                          past
                            ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                            : 'border border-[#e6b884]/30 bg-[#e6b884]/[0.06] text-[#e6b884]'
                        }`}
                      >
                        {past ? '● COMPLETED' : '○ OPEN'}
                      </span>
                    </div>

                    {/* Company + logo monogram */}
                    <div className="mt-6 flex items-center gap-4">
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-serif-editorial text-[22px] ${
                          past
                            ? 'border border-[#d4a373]/45 bg-[#e6b884]/10 text-[#e6b884]'
                            : 'border border-dashed border-white/20 bg-white/[0.02] text-[#7d786f]'
                        }`}
                      >
                        {/* Swap monogram with real logo:
                            <img src="/logos/ezitech.png" alt="EZITECH" className="h-9 w-9 object-contain" /> */}
                        {ch.monogram}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-serif-editorial text-[22px] leading-tight text-[#f6f2ea]">
                          {ch.company}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#9c958a]">
                          {ch.role}
                        </p>
                      </div>
                    </div>

                    {/* Period */}
                    <div className="mt-4 flex flex-wrap items-center gap-3 font-mono-label text-[10px] text-[#a8a196]">
                      <span>{ch.period}</span>
                      <span className="text-[#5c5852]">·</span>
                      <span>{ch.location}</span>
                    </div>

                    {/* Note */}
                    <p
                      className={`mt-4 text-[13px] leading-relaxed ${
                        past ? 'text-[#b8b2a6]' : 'text-[#9c958a]'
                      }`}
                    >
                      {ch.note}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
