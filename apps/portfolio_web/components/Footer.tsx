'use client';

import Link from 'next/link';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import Fiverr_svg_icon from './icons/Fiverr_svg_icon';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-[#d4a373]/30 bg-[#080807] py-24"
    >
      <div className="mx-auto max-w-[1160px] px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div>
          <div className="font-mono-label text-[11px] text-[#e6b884]">
            07 / LET&apos;S BUILD SOMETHING SCALABLE
          </div>
          <h3 className="font-serif-editorial mt-3 text-4xl md:text-[54px] leading-tight text-[#f6f2ea]">
            Have a SaaS or AI idea?{' '}
            <span className="italic text-[#e6b884]">Give it logic.</span>
          </h3>
          <p className="mt-4 text-[15.5px] text-[#c2bcb0]">
            Muhammad Husnain Rashid — Kahuta / Rawalpindi, Punjab, Pakistan
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              href="https://github.com/Husnain0120"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[12.5px] text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884]"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/muhammad-husnain-rashid-6000ba278/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[12.5px] text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884]"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </Link>
            <Link
              href="https://www.fiverr.com/s/lr7rDaa"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#1dbf73]/35 bg-[#1dbf73]/10 px-4 py-2 text-[12.5px] font-semibold text-[#1dbf73] hover:bg-[#1dbf73] hover:text-black"
            >
              <Fiverr_svg_icon /> Fiverr
            </Link>
            <Link
              href="https://wa.me/923121980087"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4  text-[12.5px] text-[#e2dcd0] hover:border-[#e6b884] hover:text-[#e6b884]"
            >
              <WhatsappIcon className="w-10 h-10" /> WhatsApp
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="mailto:muhammadhusnainrashid.bs@gmail.com"
            className="glass-pill rounded-full px-7 py-4 text-[14px] font-semibold text-[#f6f2ea] hover:bg-[#e6b884] hover:text-white/35 transition-all text-center"
          >
            Email Me ↗
          </Link>
          <Link
            href="https://wa.me/923121980087"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#e6b884]/50 px-7 py-4 text-[14px] font-semibold text-[#e6b884] hover:bg-[#e6b884] hover:text-black transition-all text-center"
          >
            WhatsApp: 0312-1980087 ↗
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1160px] px-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-7 font-mono-label text-[11px] text-[#9c958a]">
        <span>© 2025 MUHAMMAD HUSNAIN RASHID — MERN &amp; AGENTIC AI</span>
        <span>0312-1980087 / 0325-8491277</span>
        <span>RAWALPINDI, PAKISTAN</span>
      </div>
    </footer>
  );
}
