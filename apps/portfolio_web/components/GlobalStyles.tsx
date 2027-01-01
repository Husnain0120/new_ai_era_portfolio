'use client';

export default function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

      :root {
        --font-serif: 'Instrument Serif', Georgia, serif;
        --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        --font-mono: 'JetBrains Mono', monospace;
      }

      html {
        scroll-behavior: smooth;
        background: #050505;
        font-size: 16px;
      }

      body {
        background-color: #050505;
        color: #f6f2ea;
        font-family: var(--font-sans);
        overflow-x: hidden;
        line-height: 1.65;
      }

      .font-serif-editorial {
        font-family: var(--font-serif);
        font-weight: 400;
      }

      .font-mono-label {
        font-family: var(--font-mono);
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      .noise-overlay {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 80;
        opacity: 0.04;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      }

      .bg-blueprint {
        background-size: 76px 76px;
        background-image:
          linear-gradient(
            to right,
            rgba(212, 163, 115, 0.04) 1px,
            transparent 1px
          ),
          linear-gradient(
            to bottom,
            rgba(212, 163, 115, 0.04) 1px,
            transparent 1px
          );
      }

      .navbar-glass-compact {
        background: rgba(16, 15, 14, 0.72);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        border: 1px solid rgba(255, 255, 255, 0.11);
        box-shadow:
          0 12px 36px rgba(0, 0, 0, 0.82),
          inset 0 1px 0 rgba(255, 255, 255, 0.1),
          inset 0 -1px 0 rgba(0, 0, 0, 0.5);
      }

      .glass-pill {
        background: linear-gradient(
          180deg,
          rgba(28, 26, 23, 0.72) 0%,
          rgba(10, 10, 9, 0.65) 100%
        );
        backdrop-filter: blur(28px) saturate(160%);
        -webkit-backdrop-filter: blur(28px) saturate(160%);
        border: 1px solid rgba(212, 163, 115, 0.24);
        box-shadow:
          0 20px 50px rgba(0, 0, 0, 0.85),
          0 0 30px rgba(212, 163, 115, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          inset 0 -1px 0 rgba(212, 163, 115, 0.08);
      }

      .card-3d {
        background: linear-gradient(
          180deg,
          rgba(22, 21, 19, 0.94) 0%,
          rgba(8, 8, 7, 0.98) 100%
        );
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow:
          0 25px 60px rgba(0, 0, 0, 0.78),
          inset 0 1px 0 rgba(255, 255, 255, 0.06);
        transition:
          border-color 0.35s ease,
          box-shadow 0.35s ease;
      }
      .card-3d:hover {
        border-color: rgba(212, 163, 115, 0.5);
        box-shadow:
          0 30px 85px rgba(0, 0, 0, 0.92),
          0 0 55px rgba(212, 163, 115, 0.14);
      }

      .reveal-init {
        opacity: 0;
        transform: translateY(28px) scale(0.985);
        transition:
          opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .reveal-show {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      @keyframes marquee {
        0% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-50%);
        }
      }
      .animate-marquee {
        animation: marquee 24s linear infinite;
      }

      @keyframes pulseGlow {
        0%,
        100% {
          opacity: 0.6;
          transform: scale(1);
        }
        50% {
          opacity: 0.95;
          transform: scale(1.07);
        }
      }
      .animate-pulse-glow {
        animation: pulseGlow 5.5s ease-in-out infinite;
      }

      @keyframes scanline {
        0% {
          top: 0%;
          opacity: 0;
        }
        15% {
          opacity: 0.7;
        }
        85% {
          opacity: 0.7;
        }
        100% {
          top: 100%;
          opacity: 0;
        }
      }
      .animate-scanline {
        animation: scanline 7s linear infinite;
      }
    `}</style>
  );
}
