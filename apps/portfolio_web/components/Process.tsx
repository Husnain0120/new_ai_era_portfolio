'use client';

import { useState } from 'react';
import { useReveal } from './PortfolioUtils';

export default function Process() {
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const processReveal = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-24 md:py-36 border-t border-white/[0.07]">
      <div
        ref={processReveal.ref}
        className={`mx-auto max-w-[1160px] px-6 reveal-init ${
          processReveal.visible ? 'reveal-show' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5 font-mono-label text-[11px] text-[#a8a196]">
          <span className="text-[#e6b884]">04 / HOW I THINK &amp; WORK</span>
          <span>FROM PROBLEM TO PRODUCTION</span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[56px] leading-[1.06] text-[#f6f2ea]">
              How I work.
              <br />
              <span className="italic text-[#e6b884]">
                From logic to impact.
              </span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#c2bcb0]">
              I love breaking down complex problems, writing clean logic, and
              shipping scalable systems.
            </p>

            <div className="mt-10 space-y-2">
              <div className="font-mono-label text-[10px] text-[#e6b884]">
                ENGINEERING PROCESS
              </div>
              {[
                { num: '01', label: 'Understand the problem & edge cases' },
                {
                  num: '02',
                  label:
                    'Design database, Cloudinary & REST/OAuth architecture',
                },
                {
                  num: '03',
                  label: 'Build, Dockerize, test in Postman & deploy via CI/CD',
                },
              ].map(item => (
                <div
                  key={item.num}
                  className="flex items-center justify-between border-b border-white/[0.08] py-4 text-[15px] text-[#d6d0c4]"
                >
                  <span>
                    <span className="font-mono-label text-[11px] text-[#e6b884] mr-3">
                      {item.num}
                    </span>
                    {item.label}
                  </span>
                  <span className="text-[#e6b884]">↗</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="py-7">
                <button
                  onClick={() => setOpenAccordion(0)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div>
                    <span className="font-mono-label text-[10px] text-[#e6b884]">
                      01 / FULL-STACK &amp; BACKEND
                    </span>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl md:text-3xl text-[#f6f2ea]">
                      Build with aggressive precision.
                    </h3>
                  </div>
                  <span className="text-2xl text-[#e6b884]">
                    {openAccordion === 0 ? '−' : '+'}
                  </span>
                </button>

                {openAccordion === 0 && (
                  <div className="mt-5 space-y-5 text-[15.5px] leading-relaxed text-[#c2bcb0]">
                    <p>
                      Full-stack development using React.js, Next.js,
                      TypeScript, Node.js, Express.js, and MongoDB/MySQL with
                      secure JWT/OAuth authentication, Cloudinary WebP/Video
                      uploads, and RESTful APIs.
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {[
                        'React.js & Next.js',
                        'TypeScript',
                        'Node.js & Express',
                        'MongoDB & MySQL',
                        'Cloudinary Media',
                        'Docker & CI/CD',
                      ].map(tag => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#d4a373]/35 bg-[#d4a373]/10 px-3.5 py-1.5 font-mono-label text-[10px] text-[#f0c9a3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="py-7">
                <button
                  onClick={() => setOpenAccordion(1)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div>
                    <span className="font-mono-label text-[10px] text-[#a8a196]">
                      02 / LOGIC BUILDING &amp; TESTING
                    </span>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl md:text-3xl text-[#f6f2ea]">
                      Make complexity surrender.
                    </h3>
                  </div>
                  <span className="text-2xl text-[#a8a196]">
                    {openAccordion === 1 ? '−' : '+'}
                  </span>
                </button>
                {openAccordion === 1 && (
                  <p className="mt-5 text-[15.5px] leading-relaxed text-[#c2bcb0]">
                    API testing and debugging with Postman and browser dev
                    tools, optimizing UI responsiveness, WebP media delivery,
                    and backend reliability.
                  </p>
                )}
              </div>

              <div className="py-7">
                <button
                  onClick={() => setOpenAccordion(2)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div>
                    <span className="font-mono-label text-[10px] text-[#a8a196]">
                      03 / SAAS, CLOUD &amp; AGENTIC AI
                    </span>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl md:text-3xl text-[#f6f2ea]">
                      Bring autonomous systems forward.
                    </h3>
                  </div>
                  <span className="text-2xl text-[#a8a196]">
                    {openAccordion === 2 ? '−' : '+'}
                  </span>
                </button>
                {openAccordion === 2 && (
                  <p className="mt-5 text-[15.5px] leading-relaxed text-[#c2bcb0]">
                    Exposure to AWS cloud basics, monorepo setups, Docker
                    microservices, and Python + Agentic AI tool integrations.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
