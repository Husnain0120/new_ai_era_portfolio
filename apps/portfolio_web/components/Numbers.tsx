'use client';

import { Counter, useReveal } from './PortfolioUtils';

export default function Numbers() {
  const numbersReveal = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-24 md:py-36 border-t border-white/[0.07] bg-blueprint">
      <div
        ref={numbersReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          numbersReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">05 / THE NUMBERS, MULTIPLIED</span>
          <span>PROOF OF WORK &amp; UPSKILLING</span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.03] text-[#f6f2ea]">
              Reach is a number.
              <br />
              <span className="italic text-[#e6b884]">Logic is personal.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-8">
            <p className="text-[16px] leading-relaxed text-[#c2bcb0]">
              Every repository, API endpoint, Cloudinary media pipeline, and
              deployed app is a step toward building production-grade SaaS and
              AI systems.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-serif-editorial text-[96px] sm:text-[140px] md:text-[176px] leading-[0.85] tracking-tight text-[#f6f2ea]">
              <Counter end={3} />
              <span className="text-[#e6b884]">+</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-serif-editorial text-3xl md:text-4xl text-[#f6f2ea] leading-tight">
              Months of Industry Internship.
              <br />
              Real Full-Stack Delivery.
            </h3>
            <p className="text-[15.5px] leading-relaxed text-[#c2bcb0]">
              Completed a 3-month MERN Stack Developer internship at EZITECH
              (Mar–May 2025) in Rawalpindi, collaborating via GitHub in an Agile
              team.
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <div className="font-serif-editorial text-5xl md:text-6xl text-[#f6f2ea]">
              <Counter end={10} suffix="+" />
            </div>
            <div className="mt-2.5 font-mono-label text-[11px] text-[#e6b884]">
              SCALABLE WEB APPS &amp; MODULES
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[#b8b1a5]">
              Built secure full-stack applications featuring JWT authentication,
              RESTful APIs, Cloudinary uploads, and complete CRUD operations.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-serif-editorial text-5xl md:text-6xl text-[#f6f2ea]">
              <Counter end={100} suffix="%" />
            </div>
            <div className="mt-2.5 font-mono-label text-[11px] text-[#e6b884]">
              PROBLEM SOLVING &amp; LOGIC FOCUS
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[#b8b1a5]">
              Actively advancing in Python, Agentic AI, Docker, CI/CD, monorepo,
              and microservices alongside BB&amp;IT degree studies.
            </p>
          </div>

          <div className="md:col-span-6 md:pl-8">
            <div className="font-mono-label text-[10px] text-[#a8a196] mb-3">
              THE GUIDING PRINCIPLE
            </div>
            <blockquote className="font-serif-editorial text-2xl md:text-3xl leading-snug text-[#f6f2ea]">
              &ldquo;Think deeper. Code sharper.
              <br />
              Build SaaS that solves real problems.
              <br />
              <span className="italic text-[#e6b884]">
                Let logic lead the way.&rdquo;
              </span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
