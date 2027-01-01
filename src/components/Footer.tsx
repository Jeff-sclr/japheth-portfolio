import { ArrowUp, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { SocialIcon, socialLinks } from './SocialIcons';

const footerLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`;

  const backToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--line)] px-6 pb-10 pt-14">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-2xl font-bold text-[var(--accent)]">{siteConfig.name}</p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-[var(--subtle)]">
          {siteConfig.title}
        </p>

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)]"
          >
            <Mail size={15} className="text-[var(--accent)]" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
          <a href={phoneHref} className="inline-flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)]">
            <Phone size={15} className="text-[var(--accent)]" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
        </div>

        {socialLinks.length > 0 && (
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="glow-hover flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text)]"
                >
                  <SocialIcon name={s.name} size={16} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row">
        <p className="text-xs text-[var(--subtle)]">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={backToTop}
          className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
        >
          <ArrowUp size={14} className="text-[#ef4444]" aria-hidden="true" />
          Back to top
        </button>
      </div>
    </footer>
  );
}