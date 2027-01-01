'use client';

import { useState } from 'react';
import { useReveal } from './PortfolioUtils';

export default function About() {
  const [activeAboutTab, setActiveAboutTab] = useState<
    'Build' | 'Teach' | 'Connect'
  >('Build');
  const aboutReveal = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative py-24 md:py-36 bg-blueprint">
      <div
        ref={aboutReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          aboutReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">
            01 / THE PERSON BEHIND THE WORK
          </span>
          <span>BB&amp;IT UNDERGRADUATE — VIRTUAL UNIVERSITY OF PAKISTAN</span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="font-mono-label text-[11px] text-[#a8a196] mb-6">
              CORE DISCIPLINE — LOGIC, ARCHITECTURE &amp; INNOVATION
            </div>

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

            <div className="mt-8 w-full">
              <div className="font-mono-label text-[10px] text-[#a8a196] mb-2.5">
                DISCIPLINE
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0d0c0b] p-2">
                {(['Build', 'Teach', 'Connect'] as const).map(tab => (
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
                  {activeAboutTab === 'Build' && 'Give an idea structure.'}
                  {activeAboutTab === 'Teach' && 'Make complex logic click.'}
                  {activeAboutTab === 'Connect' && 'Build SaaS that scales.'}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c2bcb0]">
                  {activeAboutTab === 'Build' &&
                    'From Next.js/React frontends to Node/Express APIs, Cloudinary WebP/Video uploads, Docker deployments, and Postman-tested REST APIs.'}
                  {activeAboutTab === 'Teach' &&
                    'Breaking down DSA, backend architecture, and clean full-stack patterns with clarity.'}
                  {activeAboutTab === 'Connect' &&
                    'Exploring Python & Agentic AI workflows to build autonomous, intelligent SaaS tools.'}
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

          <div className="lg:col-span-7 lg:pl-10 pt-2">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.05] text-[#f6f2ea]">
              Technology is
              <br />
              the starting point.
              <br />
              <span className="italic text-[#e6b884]">
                Logic &amp; Impact are the point.
              </span>
            </h2>

            <div className="mt-8 max-w-[620px] space-y-6 text-[16px] md:text-[17px] leading-relaxed text-[#c9c2b6]">
              <p>
                I&apos;m a Motivated BB&amp;IT undergraduate at Virtual
                University of Pakistan and a MERN Stack / Next.js Developer with
                hands-on internship experience at{' '}
                <span className="text-[#f6f2ea] font-semibold">
                  EZITECH, Rawalpindi
                </span>
                .
              </p>
              <p>
                I love solving problems, building strong logic, and creating
                SaaS products with React.js, Next.js, TypeScript, Node.js,
                Express.js, MongoDB/MySQL, Cloudinary (WebP images &amp; video
                upload), Docker, CI/CD, GitHub, Postman, and Agentic AI in
                Python.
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
      </div>
    </section>
  );
}
