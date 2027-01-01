'use client';

import { useEffect, useState } from 'react';
import About from '../components/About';
import Footer from '../components/Footer';
import GlobalStyles from '../components/GlobalStyles';
import Hero from '../components/Hero';
import Journey from '../components/Journey';
import Navbar from '../components/Navbar';
import Numbers from '../components/Numbers';
import Process from '../components/Process';
import Projects from '../components/Projects';
import Skills from '../components/Skills';

export default function HusnainPortfolio() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f6f2ea] selection:bg-[#d4a373] selection:text-black overflow-x-hidden font-sans antialiased">
      <GlobalStyles />

      <div className="noise-overlay" />

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-[70] h-[3px] bg-gradient-to-r from-[#d4a373] via-[#f0c9a3] to-[#b37945] shadow-[0_0_14px_#d4a373] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Ambient cursor spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(720px circle at ${mousePos.x}% ${mousePos.y}%, rgba(212, 163, 115, 0.08), transparent 70%)`,
        }}
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />

        {/* Marquee Stack Strip */}
        <div className="overflow-hidden border-y border-[#d4a373]/25 bg-[#0a0908] py-4">
          <div className="flex w-max animate-marquee gap-10 font-mono-label text-[12px] text-[#e6b884]">
            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="flex gap-10">
                <span>MERN STACK</span>
                <span>•</span>
                <span>NEXT.JS</span>
                <span>•</span>
                <span>REACT.JS</span>
                <span>•</span>
                <span>JAVASCRIPT / TYPESCRIPT</span>
                <span>•</span>
                <span>NODE.JS &amp; EXPRESS</span>
                <span>•</span>
                <span>MONGODB / MYSQL</span>
                <span>•</span>
                <span>DOCKER &amp; CI/CD</span>
                <span>•</span>
                <span>CLOUDINARY WEBP &amp; VIDEO</span>
                <span>•</span>
                <span>POSTMAN</span>
                <span>•</span>
                <span>GITHUB</span>
                <span>•</span>
                <span>FIVERR FREELANCE</span>
                <span>•</span>
                <span>AGENTIC AI (PYTHON)</span>
                <span>•</span>
              </div>
            ))}
          </div>
        </div>
        {/* <AgentApiFlowVisualizer /> */}
        <About />
        <Projects />
        <Skills />
        <Process />
        <Numbers />
        <Journey />
      </main>

      <Footer />
    </div>
  );
}
