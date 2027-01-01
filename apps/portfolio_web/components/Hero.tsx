'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { useReveal } from './PortfolioUtils';
import Fiverr_svg_icon from './icons/Fiverr_svg_icon';

export default function Hero() {
  const heroReveal = useReveal<HTMLDivElement>();
  const [scrollY, setScrollY] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 10, y: y * -10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Scroll progress (0 to 1) for 3D push-back & blur
  const scrollProgress = Math.min(Math.max(scrollY / 520, 0), 1);
  const imageScale = 1 - scrollProgress * 0.2;
  const imageTranslateY = scrollProgress * 55;
  const imageRotateX = scrollProgress * 16;
  const imageBlur = scrollProgress * 9;
  const imageOpacity = 1 - scrollProgress * 0.45;

  return (
    <section
      ref={heroReveal.ref}
      className={`relative pt-36 pb-20 md:pt-44 md:pb-28 bg-blueprint overflow-hidden transition-all duration-1000 ${
        heroReveal.visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-6 flex justify-between items-center font-mono-label text-[11px] text-[#a8a196]">
        <span className="text-[#e6b884]">
          02 / PORTFOLIO — MERN &amp; AGENTIC AI
        </span>
        <span className="hidden sm:inline">
          KAHUTA / RAWALPINDI, PK — SOFTWARE &amp; WEB DEVELOPER
        </span>
      </div>

      <div className="relative mx-auto mt-8 max-w-[1160px] px-6">
        <div className="relative flex flex-col items-center text-center">
          <div className="hidden lg:flex flex-col items-start gap-4 absolute left-2 top-28 text-left font-mono-label text-[11px] text-[#9c958a]">
            <span className="text-[#e6b884]">● LIVE — EZITECH INTERN</span>
            <span className="text-[#c7c0b5]">
              FULL-STACK / NEXT.JS / DOCKER
            </span>
            <span className="text-[#8a8378]">
              CLOUDINARY WEBP / VIDEO UPLOAD
            </span>
          </div>

          <div className="hidden lg:flex flex-col items-end gap-4 absolute right-2 top-28 text-right font-mono-label text-[11px] text-[#9c958a]">
            <span>PYTHON &amp; AGENTIC AI</span>
            <span>SAAS ARCHITECTURE / MICROSERVICES</span>
            <span className="text-[#e6b884]">SCROLL TO EXPLORE ↓</span>
          </div>

          {/* 3D Scroll Push-Back + Edge Faded Clear Image */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative mt-4 flex items-center justify-center [perspective:1200px]"
            style={{
              transform: `perspective(1200px) rotateX(${imageRotateX + tilt.y}deg) rotateY(${tilt.x}deg) translateY(${imageTranslateY}px) scale(${imageScale})`,
              filter: `blur(${imageBlur}px)`,
              opacity: imageOpacity,
              transition:
                'transform 0.18s ease-out, filter 0.18s ease-out, opacity 0.18s ease-out',
              willChange: 'transform, filter, opacity',
            }}
          >
            <img
              src="husnain_image.png"
              alt="Muhammad Husnain Rashid"
              className="relative z-10 h-[280px] w-[250px] md:h-[375px] md:w-[335px] object-cover object-center select-none pointer-events-none"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, black 0%, black 64%, transparent 98%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, black 0%, black 64%, transparent 98%)',
                maskComposite: 'intersect',
              }}
            />
          </div>

          <h1 className="font-serif-editorial relative z-20 -mt-12 md:-mt-16 text-[50px] sm:text-[84px] md:text-[112px] leading-[0.92] tracking-[-0.02em] text-[#f6f2ea] drop-shadow-[0_12px_38px_rgba(0,0,0,0.98)]">
            Muhammad Husnain
          </h1>

          <p className="mt-6 max-w-[680px] text-[16px] md:text-[18px] leading-relaxed text-[#cfc8bc] font-light">
            MERN Stack &amp; Next.js Developer. I build scalable SaaS products
            with Docker, CI/CD, Cloudinary WebP/Video pipelines, engineer secure
            backends, and solve complex problems using Python &amp; Agentic AI.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#work"
              className="glass-pill rounded-full px-7 py-3.5 text-[14px] font-semibold text-[#f6f2ea] hover:border-[#d4a373] hover:bg-[#d4a373]/20 transition-all flex items-center gap-2"
            >
              Explore Projects <span>↗</span>
            </Link>
            <Link
              href="mailto:muhammadhusnainrashid.bs@gmail.com"
              className="px-4 py-3.5 text-[14px] font-medium text-[#e6b884] hover:text-white transition-colors flex items-center gap-1.5"
            >
              Start a conversation <span>↗</span>
            </Link>

            <div className="flex items-center gap-2.5 sm:ml-2">
              <Link
                href="https://github.com/Husnain0120"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
              >
                <GithubIcon className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/muhammad-husnain-rashid-6000ba278/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
              >
                <LinkedinIcon className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.fiverr.com/s/qbxbZyp"
                target="_blank"
                rel="noreferrer"
                aria-label="Fiverr"
                className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[#1dbf73] hover:border-[#1dbf73] hover:bg-[#1dbf73]/15 transition-all"
              >
                <Fiverr_svg_icon />
              </Link>
              <Link
                href="https://wa.me/923121980087"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884] transition-all"
              >
                <WhatsappIcon className="w-8 h-8" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1160px] px-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 font-mono-label text-[11px] text-[#9c958a]">
        <span className="flex items-center gap-2 text-[#e6b884]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#d4a373] shadow-[0_0_12px_#d4a373]" />
          OPEN TO SOFTWARE ENGINEERING &amp; FULL-STACK ROLES
        </span>
        <span>SCROLL TO DISCOVER ↓</span>
        <span className="hidden sm:inline">
          0312-1980087 — RAWALPINDI, PAKISTAN
        </span>
      </div>
    </section>
  );
}
