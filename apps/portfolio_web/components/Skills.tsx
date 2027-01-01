'use client';

import Link from 'next/link';
import { GithubIcon, LinkedinIcon } from './Icons';
import Fiverr_svg_icon from './icons/Fiverr_svg_icon';
import { TiltCard, useReveal } from './PortfolioUtils';

export default function Skills() {
  const skillsReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="skills"
      className="relative py-24 md:py-36 border-t border-white/[0.07] bg-blueprint"
    >
      <div
        ref={skillsReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          skillsReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">
            03 / TECHNICAL ARSENAL &amp; PRO STACK
          </span>
          <span>FRONTEND • BACKEND • MEDIA • DEVOPS • AGENTIC AI</span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.04] text-[#f6f2ea]">
              Full-Stack Precision.
              <br />
              <span className="italic text-[#e6b884]">
                Production-Grade Stack.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-8">
            <p className="text-[15.5px] leading-relaxed text-[#c2bcb0]">
              From React/Next.js interfaces and Cloudinary WebP/Video pipelines
              to Dockerized Node backends and Python Agentic AI.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#e6b884]">
                  01 / FRONTEND &amp; FRAMEWORKS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_10px_#e6b884]" />
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                Modern Web UI &amp; SSR
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Next.js (App Router)',
                  'React.js',
                  'JavaScript (ES6+)',
                  'TypeScript',
                  'HTML5 & CSS3',
                  'Tailwind CSS',
                  'WebP Optimization',
                  'Responsive UI',
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#e6b884]">
                  02 / BACKEND &amp; DATABASES
                </span>
                <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_10px_#e6b884]" />
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                MERN APIs &amp; Security
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Node.js',
                  'Express.js',
                  'RESTful APIs',
                  'MongoDB',
                  'MySQL / SQL',
                  'JWT & OAuth',
                  'CRUD Operations',
                  'Microservices',
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#e6b884]">
                  03 / MEDIA &amp; CLOUD STORAGE
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                Cloudinary &amp; WebP Pipeline
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Cloudinary Upload',
                  'Image WebP Compression',
                  'Video Upload & Streaming',
                  'Multer / File Handling',
                  'AWS Cloud Basics',
                  'CDN Delivery',
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-xl border border-emerald-400/25 bg-emerald-950/30 px-3 py-1.5 text-[12.5px] font-medium text-emerald-200 hover:border-emerald-400 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#e6b884]">
                  04 / DEVOPS &amp; TESTING
                </span>
                <span className="h-2 w-2 rounded-full bg-[#e6b884] shadow-[0_0_10px_#e6b884]" />
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                Docker, CI/CD &amp; QA
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Docker Containers',
                  'CI/CD Pipelines',
                  'Git & GitHub',
                  'Monorepo Architecture',
                  'Postman API Testing',
                  'Debugging & Optimization',
                  'Agile Teamwork',
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#e6b884]">
                  05 / PYTHON &amp; AGENTIC AI
                </span>
                <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
              </div>
              <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                Autonomous Workflows
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Python Programming',
                  'Agentic AI Workflows',
                  'Tool Calling & Integration',
                  'Logic Building',
                  'Automation Scripts',
                  'Problem Solving',
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-xl border border-purple-400/25 bg-purple-950/25 px-3 py-1.5 text-[12.5px] font-medium text-purple-200 hover:border-purple-400 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d h-full rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="font-mono-label text-[10px] text-[#e6b884]">
                  06 / DEVELOPER PROFILES &amp; FREELANCE
                </div>
                <h3 className="font-serif-editorial mt-2 text-2xl text-[#f6f2ea]">
                  GitHub, LinkedIn &amp; Fiverr
                </h3>
                <p className="mt-2 text-[13.5px] text-[#b8b1a5]">
                  Clean, maintainable repositories with Agile collaboration, API
                  test collections, and freelance delivery on Fiverr.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="https://github.com/Husnain0120"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-[13px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
                >
                  <GithubIcon className="w-4 h-4" /> GitHub ↗
                </Link>
                <Link
                  href="https://www.linkedin.com/in/muhammad-husnain-rashid-6000ba278/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-[13px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn ↗
                </Link>
                <Link
                  href="https://www.fiverr.com/s/mmDmlm8"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-[#1dbf73]/40 bg-[#1dbf73]/10 px-3.5 py-2.5 text-[13px] font-semibold text-[#1dbf73] hover:bg-[#1dbf73] hover:text-black transition-all"
                >
                  <Fiverr_svg_icon /> Fiverr ↗
                </Link>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
