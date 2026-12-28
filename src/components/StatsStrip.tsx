import { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/siteData';

export function StatsStrip() {
  const containerRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(() => STATS.map((s) => s.target));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || animatedRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      animatedRef.current = true;
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(
            STATS.map((item) =>
              progress < 1 ? Math.max(1, Math.floor(item.target * eased)) : item.target
            )
          );
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={containerRef} className="stats-banner-container" aria-label="Company highlights">
      <div className="stats-banner">
        {STATS.map((stat, idx) => (
          <div key={stat.label} className="stat-item">
            <h2>
              {counts[idx]}
              {stat.suffix}
            </h2>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-subtext">{stat.subtext}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
