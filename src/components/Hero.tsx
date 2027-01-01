import { useEffect, useRef, type CSSProperties } from 'react';
import { Award, Globe, Send, Briefcase } from 'lucide-react';
import { siteConfig } from '../config/site';

const roleLabel = 'Web & AI';
const roleMain = 'Automation Developer';

// Soft teal glow behind the head, as in the reference
const spotlight: CSSProperties = {
  background:
    'radial-gradient(ellipse 42% 40% at 50% 34%, rgba(25,179,148,0.22) 0%, rgba(25,179,148,0.07) 45%, transparent 75%)',
};

// Oval fade on all four sides, so the photo has no frame or hard edge
const allSidesFade: CSSProperties = {
  WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 48%, #000 62%, transparent 100%)',
  maskImage: 'radial-gradient(ellipse 50% 50% at 50% 48%, #000 62%, transparent 100%)',
};

export default function Hero() {
  const wordRef = useRef<HTMLParagraphElement>(null);

  // Background word follows the cursor slightly (skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      if (wordRef.current) {
        wordRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-6 pb-24 pt-28">
      {/* Back layer: the big faded word, centered behind everything */}
      <div className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex justify-center">
        <p
          ref={wordRef}
          aria-hidden="true"
          className="select-none whitespace-nowrap text-[15vw] font-black leading-none text-white/[0.05] transition-transform duration-500 ease-out"
        >
          JAPHETH
        </p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text column */}
        <div>
          <div className="flex flex-wrap gap-3">
            <span className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--bg-soft)] px-4 py-2 text-sm font-medium text-[var(--text)]">
              <Award size={15} className="text-[var(--accent-warm)]" aria-hidden="true" />
              {siteConfig.stats.yearsExperience} years experience
            </span>
            <span className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--bg-soft)] px-4 py-2 text-sm font-medium text-[var(--text)]">
              <Globe size={15} className="text-[var(--accent)]" aria-hidden="true" />
              {siteConfig.stats.projectsCompleted} projects completed
            </span>
          </div>

          <p className="mt-10 text-[28px] font-bold text-[var(--text)]">
            Hello, <span className="font-normal text-[var(--muted)]">I am</span>
          </p>
          <h1 className="mt-1 text-[44px] font-bold leading-tight text-[var(--accent)] md:text-[56px]">
            {siteConfig.name}
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[var(--muted)]">
            {siteConfig.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-7 py-3 text-sm font-medium text-[var(--text)]"
            >
              <Send size={16} aria-hidden="true" />
              Contact me
            </a>
            <a
              href="#projects"
              className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-7 py-3 text-sm font-medium text-[var(--text)]"
            >
              <Briefcase size={16} aria-hidden="true" />
              View projects
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Core skills">
            {siteConfig.tags.map((tag) => (
              <li
                key={tag}
                className="glow-hover rounded-full border border-[var(--line)] px-4 py-2 text-xs font-medium text-[var(--text)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo column: larger photo, faded on all sides, role text beneath it */}
        <div className="flex flex-col items-center justify-self-center">
          <div className="relative h-[520px] w-[520px] max-w-full md:h-[600px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={spotlight} />
            <img
              src={siteConfig.portrait}
              alt={`Portrait of ${siteConfig.name}`}
              className="absolute inset-0 h-full w-full object-contain object-bottom"
              style={allSidesFade}
            />
          </div>

          <div className="relative z-10 -mt-6 text-center">
            <p className="text-xl font-bold uppercase tracking-wide text-[var(--accent-warm)] md:text-3xl">
              {roleLabel}
            </p>
            <p className="mt-1 text-3xl font-black uppercase leading-[0.95] text-[#e9e2cf] md:text-5xl">
              {roleMain}
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll down to the About section"
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-[var(--muted)] pt-1.5">
          <span
            className="h-2 w-[3px] rounded-full bg-[var(--muted)]"
            style={{ animation: 'scrollDot 1.6s ease-in-out infinite' }}
          />
        </span>
        Scroll down
      </a>
    </section>
  );
}