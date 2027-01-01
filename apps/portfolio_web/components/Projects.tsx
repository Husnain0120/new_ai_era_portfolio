'use client';

import { useState } from 'react';
import { GithubIcon } from './Icons';
import { TiltCard, useReveal } from './PortfolioUtils';

export default function Projects() {
  const [openProject, setOpenProject] = useState<number | null>(null);
  const workReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="work"
      className="relative py-24 md:py-36 border-t border-white/[0.07]"
    >
      <div
        ref={workReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          workReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">
            02 / SELECTED WORK &amp; PRODUCTION PROJECTS
          </span>
          <span>NEXT.JS + MERN + CLOUDINARY + DOCKER + AI</span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.03] text-[#f6f2ea]">
              Ideas are a start.
              <br />
              <span className="italic text-[#e6b884]">This is the work.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-8">
            <p className="text-[16px] leading-relaxed text-[#c2bcb0]">
              Production-ready SaaS applications, EZITECH full-stack modules,
              Cloudinary WebP/Video upload systems, and Agentic AI workflows.
            </p>
          </div>
        </div>

        <TiltCard className="mt-14">
          <div className="card-3d grid grid-cols-1 gap-8 rounded-3xl p-5 md:p-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#d4a373]/30 bg-[#0b0a09] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#d4a373]/70" />
                    <span className="h-3 w-3 rounded-full bg-white/15" />
                    <span className="h-3 w-3 rounded-full bg-white/15" />
                  </div>
                  <div className="rounded-md border border-white/[0.07] bg-black/60 px-4 sm:px-8 py-1 font-mono-label text-[10px] text-[#e6b884] truncate">
                    ezitech-saas / cloudinary-webp-video
                  </div>
                  <span className="text-[#e6b884] text-sm">↗</span>
                </div>

                <div className="relative h-[240px] sm:h-[300px] md:h-[340px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop"
                    alt="EZITECH Full-Stack SaaS & Cloudinary Media Pipeline"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080807] via-[#080807]/45 to-transparent" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#d4a373]/50 bg-black/70 px-3 py-1 font-mono-label text-[10px] text-[#e6b884] backdrop-blur-md">
                      JWT AUTH + REST API
                    </span>
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-950/70 px-3 py-1 font-mono-label text-[10px] text-emerald-300 backdrop-blur-md">
                      CLOUDINARY WEBP / VIDEO UPLOAD
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-label text-[10px] text-[#d6d0c4]">
                      NEXT.JS / NODE.JS / MONGODB / MYSQL / DOCKER
                    </span>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 text-[11px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md"
                    >
                      <GithubIcon className="w-3.5 h-3.5" /> View Repo ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="font-mono-label text-[11px] text-[#e6b884]">
                01 / FULL-STACK SAAS &amp; MEDIA PIPELINE
              </div>
              <h3 className="font-serif-editorial mt-2 text-3xl md:text-4xl leading-tight text-[#f6f2ea]">
                Scalable SaaS Platform @ EZITECH
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#c2bcb0]">
                Developed frontend and backend modules with JWT/OAuth
                authentication, RESTful APIs, complete CRUD, Cloudinary
                image/video optimization (WebP), Postman API testing, and
                Dockerized deployment.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Next.js',
                  'React.js',
                  'Node.js',
                  'MongoDB',
                  'Cloudinary WebP',
                  'Docker',
                  'Postman',
                ].map(t => (
                  <span
                    key={t}
                    className="rounded-full border border-[#d4a373]/30 bg-[#d4a373]/10 px-3 py-1 font-mono-label text-[10px] text-[#f0c9a3]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#e6b884] px-4 py-2 text-[12px] font-semibold text-black hover:bg-white transition-colors"
                >
                  Live Preview ↗
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[12px] font-semibold text-[#f6f2ea] hover:border-[#e6b884]"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </TiltCard>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <TiltCard>
            <div className="card-3d rounded-3xl p-5 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-[#d4a373]/25 bg-[#0b0a09]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-4 py-2.5">
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d4a373]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-label text-[10px] text-[#e6b884] truncate">
                    python / agentic-ai-workflows
                  </span>
                  <span className="text-[#e6b884] text-xs">↗</span>
                </div>
                <div className="relative h-[210px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=900&auto=format&fit=crop"
                    alt="Autonomous AI Agent Workflows in Python"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-black/30" />
                  <span className="absolute top-3 left-3 rounded-full border border-[#d4a373]/45 bg-black/70 px-3 py-1 font-mono-label text-[9px] text-[#e6b884] backdrop-blur-md">
                    PYTHON + AUTONOMOUS AGENTS
                  </span>
                </div>
              </div>

              <div className="mt-6 px-1 pb-2">
                <div className="flex items-center justify-between">
                  <div className="font-mono-label text-[11px] text-[#e6b884]">
                    02 / PYTHON &amp; AGENTIC AI
                  </div>
                  <span className="font-mono-label text-[10px] text-[#8a8378]">
                    AI AUTOMATION
                  </span>
                </div>
                <h3 className="font-serif-editorial mt-2 text-2xl md:text-3xl text-[#f6f2ea]">
                  Autonomous AI Agent Workflows
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c2bcb0]">
                  Developing Python skills and exploring autonomous AI agent
                  workflows, tool calling, Cloudinary media hooks, and
                  intelligent task orchestration.
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <div className="flex gap-2">
                    {['Python', 'Agentic AI', 'REST APIs'].map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-label text-[9px] text-[#d6d0c4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-semibold text-[#e6b884] hover:text-white flex items-center gap-1"
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>

          <TiltCard>
            <div className="card-3d rounded-3xl p-5 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-[#d4a373]/25 bg-[#0b0a09]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-4 py-2.5">
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d4a373]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-label text-[10px] text-[#e6b884] truncate">
                    docker / ci-cd / monorepo
                  </span>
                  <span className="text-[#e6b884] text-xs">↗</span>
                </div>
                <div className="relative h-[210px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=900&auto=format&fit=crop"
                    alt="Docker CI/CD Monorepo Microservices"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-black/30" />
                  <span className="absolute top-3 left-3 rounded-full border border-[#d4a373]/45 bg-black/70 px-3 py-1 font-mono-label text-[9px] text-[#e6b884] backdrop-blur-md">
                    DOCKER + GITHUB ACTIONS CI/CD
                  </span>
                </div>
              </div>

              <div className="mt-6 px-1 pb-2">
                <div className="flex items-center justify-between">
                  <div className="font-mono-label text-[11px] text-[#e6b884]">
                    03 / SAAS DEVOPS &amp; ARCHITECTURE
                  </div>
                  <span className="font-mono-label text-[10px] text-[#8a8378]">
                    CLOUD PIPELINE
                  </span>
                </div>
                <h3 className="font-serif-editorial mt-2 text-2xl md:text-3xl text-[#f6f2ea]">
                  SaaS Monorepo &amp; Docker CI/CD Pipeline
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c2bcb0]">
                  Practical architecture with monorepo setups, microservices,
                  Docker containers, automated CI/CD deployment flows, and AWS
                  cloud basics.
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <div className="flex gap-2">
                    {['Docker', 'CI/CD', 'Microservices'].map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-label text-[9px] text-[#d6d0c4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-semibold text-[#e6b884] hover:text-white flex items-center gap-1"
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <div
            onClick={() => setOpenProject(openProject === 4 ? null : 4)}
            className="group cursor-pointer py-7 transition-colors hover:bg-[#d4a373]/[0.06] px-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono-label text-[11px] text-[#e6b884]">
                  04 / LOGIC &amp; PROBLEM SOLVING PLATFORM
                </div>
                <h3 className="font-serif-editorial mt-1.5 text-2xl md:text-3xl text-[#f6f2ea] group-hover:text-[#e6b884] transition-colors">
                  SaaS Logic Building &amp; Dev Workflow Tool
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full border border-[#d4a373]/50 bg-[#d4a373]/15 px-4 py-1.5 font-mono-label text-[10px] text-[#e6b884]">
                  Active Build
                </span>
                <span className="text-xl text-[#b8b1a5] group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </div>
            </div>
            {openProject === 4 && (
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#c2bcb0]">
                Designed around algorithmic logic building, Postman API testing,
                Cloudinary asset uploads, and real-world SaaS problem-solving
                workflows.
              </p>
            )}
          </div>

          <div
            onClick={() => setOpenProject(openProject === 5 ? null : 5)}
            className="group cursor-pointer py-7 transition-colors hover:bg-[#d4a373]/[0.06] px-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono-label text-[11px] text-[#e6b884]">
                  05 / BB&amp;IT ACADEMIC &amp; SYSTEM DESIGN
                </div>
                <h3 className="font-serif-editorial mt-1.5 text-2xl md:text-3xl text-[#f6f2ea] group-hover:text-[#e6b884] transition-colors">
                  Business &amp; Information Technology Systems
                </h3>
              </div>
              <span className="text-xl text-[#b8b1a5] group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </div>
            {openProject === 5 && (
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#c2bcb0]">
                Combining business principles with full-stack architecture,
                databases, and modern IT infrastructure at Virtual University of
                Pakistan.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#e6b884] hover:text-white"
          >
            Discuss a SaaS / Full-Stack project <span>↗</span>
          </a>
          <div className="flex flex-wrap gap-4 font-mono-label text-[11px] text-[#a8a196]">
            <span>GitHub / Postman / Docker / CI-CD</span>
            <span>•</span>
            <span>Cloudinary WebP &amp; Video Upload</span>
          </div>
        </div>
      </div>
    </section>
  );
}
