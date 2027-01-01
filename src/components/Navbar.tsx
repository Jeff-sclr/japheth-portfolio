import { useEffect, useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/site';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a background and border to the header after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const goTo = (id: string) => {
    setMenuOpen(false);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-[var(--line)] bg-[var(--bg)]/95' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo('home');
          }}
          className="text-lg font-medium tracking-wide"
        >
          {siteConfig.logo}
          <span className="text-[var(--accent)]">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(item.id);
                  }}
                  aria-current={active ? 'true' : undefined}
                  className={`glow-hover block rounded-full border px-4 py-2 text-sm transition-colors ${
                    active
                      ? 'border-[var(--accent)] text-[var(--accent)]'
                      : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          {/* Scrolls to the CV viewer section on the page */}
          <a
            href="#cv"
            onClick={(e) => {
              e.preventDefault();
              goTo('cv');
            }}
            className="glow-hover hidden items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm md:inline-flex"
          >
            <ExternalLink size={14} aria-hidden="true" />
            View CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="glow-hover rounded-full border border-[var(--line)] p-2 md:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[var(--line)] bg-[var(--bg)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(item.id);
                  }}
                  className="block rounded-lg px-3 py-3 text-[var(--muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--text)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#cv"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('cv');
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-[var(--accent)] hover:bg-[var(--bg-soft)]"
              >
                <ExternalLink size={14} aria-hidden="true" />
                View CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}