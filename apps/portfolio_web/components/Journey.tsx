'use client';

import { useReveal } from './PortfolioUtils';

export default function Journey() {
  const journeyReveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="journey"
      className="relative py-24 md:py-36 border-t border-white/[0.07]"
    >
      <div
        ref={journeyReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          journeyReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-mono-label text-[10px] text-[#e6b884]">
              06 / THE LONGER VIEW / EDUCATION &amp; JOURNEY
            </div>
            <h2 className="font-serif-editorial mt-4 text-4xl sm:text-5xl md:text-[54px] leading-[1.06] text-[#f6f2ea]">
              From Kahuta.
              <br />
              <span className="italic text-[#e6b884]">
                To building scalable systems.
              </span>
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-[#c2bcb0]">
              From Matriculation in Computer Science at Govt. High School Kahuta
              (2019) to Intermediate FSc (2022) and BS Business &amp;
              Information Technology at Virtual University of Pakistan (Sep 2023
              – Present).
            </p>
            <div className="mt-7 space-y-3 text-[14.5px] text-[#c2bcb0]">
              <div>
                <span className="text-[#e6b884] font-mono-label text-[11px]">
                  LANGUAGES:
                </span>{' '}
                English (Fluent), Urdu (Native), Punjabi (Native)
              </div>
              <div>
                <span className="text-[#e6b884] font-mono-label text-[11px]">
                  LOCATION:
                </span>{' '}
                Kahuta / Rawalpindi, Punjab, Pakistan
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="space-y-9 border-l border-[#d4a373]/30 pl-7">
              <div className="relative">
                <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#e6b884] shadow-[0_0_16px_#e6b884]" />
                <div className="font-mono-label text-[11px] text-[#e6b884]">
                  MAR 2025 – MAY 2025 (3 MOS) — EZITECH RAWALPINDI
                </div>
                <h4 className="font-serif-editorial mt-1.5 text-2xl md:text-[28px] text-[#f6f2ea]">
                  MERN Stack Developer (Intern)
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#c2bcb0]">
                  Developed full-stack modules, implemented JWT auth &amp; REST
                  APIs, Cloudinary media uploads, Postman testing, and gained
                  exposure to AWS, monorepo, Docker, and microservices.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#d4a373]/90" />
                <div className="font-mono-label text-[11px] text-[#e6b884]">
                  SEP 2023 – PRESENT — VIRTUAL UNIVERSITY OF PAKISTAN
                </div>
                <h4 className="font-serif-editorial mt-1.5 text-2xl md:text-[28px] text-[#f6f2ea]">
                  BS in Business &amp; Information Technology (BB&amp;IT)
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#c2bcb0]">
                  Integrating business principles with software development, web
                  architecture, databases, and IT.
                </p>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-white/40" />
                <div className="font-mono-label text-[11px] text-[#a8a196]">
                  2022 — GOVT. DEGREE COLLEGE, KAHUTA
                </div>
                <h4 className="font-serif-editorial mt-1.5 text-2xl md:text-[28px] text-[#f6f2ea]">
                  Intermediate (FSc)
                </h4>
              </div>

              <div className="relative">
                <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-white/40" />
                <div className="font-mono-label text-[11px] text-[#a8a196]">
                  2019 — GOVT. HIGH SCHOOL, KAHUTA
                </div>
                <h4 className="font-serif-editorial mt-1.5 text-2xl md:text-[28px] text-[#f6f2ea]">
                  Matriculation (Computer Science)
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
