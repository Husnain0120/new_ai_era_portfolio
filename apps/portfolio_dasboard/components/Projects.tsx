'use client';
import { usePortfolioData } from '@/lib/portfolioStore';

export default function Projects() {
  const { projects } = usePortfolioData(); // 👈 yahan se aata hai

  return (
    <section id="work">
      {/* ...existing markup... */}
      {projects.map(p => (
        <div key={p.id}>
          <p>
            {p.index} / {p.kicker}
          </p>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <div>
            {p.tags.map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <span>
            {p.status} · {p.progress}%
          </span>
        </div>
      ))}
    </section>
  );
}
