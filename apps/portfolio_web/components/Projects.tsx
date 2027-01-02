'use client';

import { Lock } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { GithubIcon } from './Icons';
import { TiltCard, useReveal } from './PortfolioUtils';

export default function Projects() {
  const [openProject, setOpenProject] = useState<number | null>(null);
  const workReveal = useReveal<HTMLDivElement>();
  const isPrivate = true;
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

        {/* ===== FEATURED CARD ===== */}
        <TiltCard className="mt-14">
          <div className="card-3d grid grid-cols-1 gap-8 rounded-3xl p-5 md:p-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#d4a373]/30 bg-[#0b0a09] shadow-2xl">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#121110] px-3 sm:px-4 py-2 sm:py-3">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#d4a373]/70" />
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-white/15" />
                  </div>
                  <div className="min-w-0 flex-1 rounded-md border border-white/[0.07] bg-black/60 px-2 sm:px-4 py-0.5 sm:py-1 text-center font-mono-label text-[9px] sm:text-[10px] text-[#e6b884] truncate">
                    EDU LMS / School Management System
                  </div>
                  <span className="text-[#e6b884] text-xs sm:text-sm shrink-0">
                    ↗
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="eduLMS_showcase3.png"
                    alt="EZITECH Full-Stack SaaS & Cloudinary Media Pipeline"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080807] via-[#080807]/45 to-transparent" />

                  {/* ✅ Responsive badges — wrap cleanly on mobile, never overlap */}
                  <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1 sm:top-4 sm:left-4 sm:right-auto sm:gap-2">
                    <span className="rounded-full border border-[#d4a373]/50 bg-black/70 px-2 py-0.5 font-mono-label text-[8px] leading-tight text-[#e6b884] backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px]">
                      JWT AUTH + REST API + RBAC
                    </span>
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-950/70 px-2 py-0.5 font-mono-label text-[8px] leading-tight text-emerald-300 backdrop-blur-md sm:px-3 sm:py-1 sm:text-[10px]">
                      VIDEO UPLOAD
                    </span>
                  </div>

                  {/* ✅ Bottom bar — tech stack hidden on mobile, Private pill stays */}
                  <div className="absolute bottom-2 left-2 right-2 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
                    <span className="hidden sm:inline font-mono-label text-[10px] text-[#d6d0c4]">
                      NEXT.JS / NODE.JS / MONGODB / DOCKER / VERCEL / GITHUB
                    </span>
                    {isPrivate ? (
                      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[10px] sm:px-3.5 sm:py-1.5 sm:text-[11px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#bab095"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-lock preview-icon"
                        >
                          <rect
                            width="18"
                            height="11"
                            x="3"
                            y="11"
                            rx="2"
                            ry="2"
                          />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        Private
                      </div>
                    ) : (
                      <Link
                        href="https://github.com/Husnain0120/school_management_sys"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 text-[11px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md"
                      >
                        <GithubIcon className="w-3.5 h-3.5" /> View Repo ↗
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="font-mono-label text-[11px] text-[#e6b884]">
                01 / FULL-STACK SAAS &amp; Complete LMS Platform
              </div>
              <h3 className="font-serif-editorial mt-2 text-3xl md:text-4xl leading-tight text-[#f6f2ea]">
                Complete LMS Platform - Educational Management System
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#c2bcb0]">
                Full-stack Learning Management System with MongoDB, Next.js &
                React. Features role-based access (Admin/Teacher/Student),
                admission management, attendance tracking, lecture uploads, and
                class management. Stage 1 complete with testing system and AI
                integration planned for future updates.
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
                <Link
                  href="https://school-management-sys-five.vercel.app/"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#e6b884] px-4 py-2 text-[12px] font-semibold text-black hover:bg-white transition-colors"
                >
                  Live Preview ↗
                </Link>
                <Link
                  href={
                    isPrivate
                      ? '#'
                      : 'https://github.com/Husnain0120/school_management_sys'
                  }
                  target={isPrivate ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-disabled={isPrivate}
                  tabIndex={isPrivate ? -1 : 0}
                  onClick={e => {
                    if (isPrivate) e.preventDefault();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[12px] font-semibold text-[#f6f2ea] hover:border-[#e6b884] ${
                    isPrivate
                      ? 'pointer-events-none opacity-50 cursor-not-allowed'
                      : ''
                  }`}
                >
                  <GithubIcon className="w-3.5 h-3.5" /> GitHub
                </Link>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* ✅ 3 CARDS — hover preview on desktop, always-visible button on mobile */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
          {/* ===== Card 02: Ranius ===== */}
          <TiltCard className="h-full">
            <div className="card-3d flex h-full flex-col rounded-2xl p-3">
              <div className="overflow-hidden rounded-xl border border-[#d4a373]/25 bg-[#0b0a09]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-2 py-1.5">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d4a373]/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-label text-[8px] text-[#e6b884] truncate">
                    ranius / linkedin-clone
                  </span>
                  <span className="text-[#e6b884] text-[9px]">↗</span>
                </div>

                <div className="group relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="Ranius_network_app.png"
                    alt="Ranius - LinkedIn Clone Professional Network App"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-black/30" />
                  <span className="absolute top-2 left-2 rounded-full border border-[#d4a373]/45 bg-black/70 px-2 py-0.5 font-mono-label text-[7.5px] text-[#e6b884] backdrop-blur-md">
                    NEXT.JS + CLERK AUTH
                  </span>

                  {/* ✅ Mobile: button always visible at bottom. Desktop: dark overlay on hover */}
                  <div className="absolute inset-0 flex items-end justify-center p-3 opacity-100 transition-opacity duration-300 md:items-center md:opacity-0 md:group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:bg-gradient-to-t md:from-black/55 md:via-black/55 md:to-black/55" />
                    <Link
                      href="https://linkdeen-clone-with-next-js.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="relative inline-flex items-center gap-1.5 rounded-full bg-[#e6b884] px-3.5 py-1.5 text-[11px] font-semibold text-black hover:bg-white transition-colors"
                    >
                      Live Preview ↗
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <div className="font-mono-label text-[9px] text-[#e6b884]">
                    02 / PROFESSIONAL NETWORKING
                  </div>
                  <span className="flex items-center gap-1 font-mono-label text-[8px] text-[#8a8378]">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    In Progress
                  </span>
                </div>
                <h3 className="font-serif-editorial mt-1 text-base md:text-lg text-[#f6f2ea]">
                  Ranius — LinkedIn Clone &amp; Network App
                </h3>
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-[#c2bcb0]">
                  LinkedIn-inspired networking platform built with Next.js and
                  Clerk auth. Profiles, connections, posts, likes &amp;
                  comments, real-time messages, and dark mode UI — currently in
                  active development.
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {['Next.js', 'Clerk', 'Chat', 'Network'].map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono-label text-[7.5px] text-[#d6d0c4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {isPrivate ? (
                    <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2 py-0.5 text-[9px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md">
                      <Lock size={8} />
                      Private
                    </div>
                  ) : (
                    <Link
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold text-[#e6b884] hover:text-white flex items-center gap-1 shrink-0 ml-2"
                    >
                      Code ↗
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* ===== Card 03: Saman.com E-commerce ===== */}
          <TiltCard className="h-full">
            <div className="card-3d flex h-full flex-col rounded-2xl p-3">
              <div className="overflow-hidden rounded-xl border border-[#d4a373]/25 bg-[#0b0a09]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-2 py-1.5">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d4a373]/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-label text-[8px] text-[#e6b884] truncate">
                    saman.com / ecommerce
                  </span>
                  <span className="text-[#e6b884] text-[9px]">↗</span>
                </div>

                <div className="group relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="saman.com.png"
                    alt="Saman.com — E-commerce Website"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-black/30" />
                  <span className="absolute top-2 left-2 rounded-full border border-[#d4a373]/45 bg-black/70 px-2 py-0.5 font-mono-label text-[7.5px] text-[#e6b884] backdrop-blur-md">
                    NEXT.JS + STRIPE + SANITY
                  </span>

                  <div className="absolute inset-0 flex items-end justify-center p-3 opacity-100 transition-opacity duration-300 md:items-center md:opacity-0 md:group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:bg-gradient-to-t md:from-black/55 md:via-black/55 md:to-black/55" />
                    <Link
                      href="https://e-ranius.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="relative inline-flex items-center gap-1.5 rounded-full bg-[#e6b884] px-3.5 py-1.5 text-[11px] font-semibold text-black hover:bg-white transition-colors"
                    >
                      Live Preview ↗
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <div className="font-mono-label text-[9px] text-[#e6b884]">
                    03 / E-COMMERCE PLATFORM
                  </div>
                  <span className="flex items-center gap-1 font-mono-label text-[8px] text-[#8a8378]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Complete
                  </span>
                </div>
                <h3 className="font-serif-editorial mt-1 text-base md:text-lg text-[#f6f2ea]">
                  Saman.com — E-commerce Website
                </h3>
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-[#c2bcb0]">
                  Full-stack e-commerce platform built with Next.js and Clerk
                  auth. Features Stripe payments, Sanity CMS, a real-time admin
                  dashboard, product browsing, seamless checkout, and dark mode
                  support — live in production.
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {[
                      'Next.js',
                      'Stripe',
                      'Sanity CMS',
                      'Clerk Auth',
                      'Realtime',
                      'Dashboard',
                    ].map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono-label text-[7.5px] text-[#d6d0c4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {isPrivate ? (
                    <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2 py-0.5 text-[9px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md">
                      <Lock size={8} />
                      Private
                    </div>
                  ) : (
                    <Link
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold text-[#e6b884] hover:text-white flex items-center gap-1 shrink-0 ml-2"
                    >
                      Code ↗
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* ===== Card 04: EduBlogs ===== */}
          <TiltCard className="h-full">
            <div className="card-3d flex h-full flex-col rounded-2xl p-3">
              <div className="overflow-hidden rounded-xl border border-[#d4a373]/25 bg-[#0b0a09]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121110] px-2 py-1.5">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d4a373]/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-label text-[8px] text-[#e6b884] truncate">
                    edublogs / ai-blog
                  </span>
                  <span className="text-[#e6b884] text-[9px]">↗</span>
                </div>

                <div className="group relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="edublogs.png"
                    alt="EduBlogs — AI-Powered Article & Blog Platform"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-black/30" />
                  <span className="absolute top-2 left-2 rounded-full border border-[#d4a373]/45 bg-black/70 px-2 py-0.5 font-mono-label text-[7.5px] text-[#e6b884] backdrop-blur-md">
                    NEXT.JS + SHADCN + NEXTAUTH
                  </span>

                  <div className="absolute inset-0 flex items-end justify-center p-3 opacity-100 transition-opacity duration-300 md:items-center md:opacity-0 md:group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:bg-gradient-to-t md:from-black/55 md:via-black/55 md:to-black/55" />
                    <Link
                      href="https://edu-manage-monorepo.vercel.app/blogs"
                      target="_blank"
                      rel="noreferrer"
                      className="relative inline-flex items-center gap-1.5 rounded-full bg-[#e6b884] px-3.5 py-1.5 text-[11px] font-semibold text-black hover:bg-white transition-colors"
                    >
                      Live Preview ↗
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <div className="font-mono-label text-[9px] text-[#e6b884]">
                    04 / AI CONTENT &amp; BLOGGING
                  </div>
                  <span className="flex items-center gap-1 font-mono-label text-[8px] text-[#8a8378]">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    In Progress
                  </span>
                </div>
                <h3 className="font-serif-editorial mt-1 text-base md:text-lg text-[#f6f2ea]">
                  EduBlogs — AI-Powered Article Platform
                </h3>
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-[#c2bcb0]">
                  Article platform with a rich-text editor, likes, threaded
                  comments &amp; replies, view tracking, profile management, and
                  a follow system. Includes an AI agent to write articles and
                  suggest posts — built with Next.js, Tailwind, shadcn/ui, and
                  NextAuth (Google login). More features coming soon.
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                  <div className="flex flex-wrap gap-1">
                    {[
                      'Next.js',
                      'Tailwind',
                      'shadcn',
                      'NextAuth',
                      'AI Agent',
                    ].map(tag => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono-label text-[7.5px] text-[#d6d0c4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {isPrivate ? (
                    <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2 py-0.5 text-[9px] font-semibold text-white hover:border-[#e6b884] hover:text-[#e6b884] backdrop-blur-md">
                      <Lock size={8} />
                      Private
                    </div>
                  ) : (
                    <Link
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold text-[#e6b884] hover:text-white flex items-center gap-1 shrink-0 ml-2"
                    >
                      Code ↗
                    </Link>
                  )}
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
                  05 / LOGIC &amp; PROBLEM SOLVING PLATFORM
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
                  06 / BB&amp;IT ACADEMIC &amp; SYSTEM DESIGN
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
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#e6b884] hover:text-white"
          >
            Discuss a SaaS / Full-Stack project <span>↗</span>
          </Link>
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
