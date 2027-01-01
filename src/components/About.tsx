import type { LucideIcon } from 'lucide-react';
import { Code2, Search, Bot, Briefcase, Quote, Languages } from 'lucide-react';
import type { CSSProperties } from 'react';
import { siteConfig } from '../config/site';
import SkillGroups, { skillGroups } from './Skills';

// Soft glow behind the head, kept faint
const spotlight: CSSProperties = {
  background:
    'radial-gradient(ellipse 40% 40% at 50% 30%, rgba(25,179,148,0.14) 0%, rgba(25,179,148,0.04) 45%, transparent 75%)',
};

// The four capability cards. Edit the wording here if you want it different.
const capabilities: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Code2,
    title: 'Web Development',
    text: 'Responsive websites and web applications, from interface design to backend and deployment.',
  },
  {
    icon: Search,
    title: 'Technical SEO',
    text: 'Site structure, URLs, crawlability, indexability, and performance, tracked with Search Console and GA4.',
  },
  {
    icon: Bot,
    title: 'AI & Automation',
    text: 'AI chatbots, AI agents, and automated workflows built with n8n, webhooks, and APIs.',
  },
  {
    icon: Briefcase,
    title: 'Business Analysis',
    text: 'Requirements analysis, solution consulting, testing, and system integration.',
  },
];

// Stats come from the config file. Skill groups are counted from the skills list.
const stats = [
  { value: siteConfig.stats.yearsExperience, label: 'Years of experience' },
  { value: siteConfig.stats.projectsCompleted, label: 'Projects completed' },
  { value: siteConfig.stats.deliverables, label: 'Deliverables' },
  { value: String(skillGroups.length), label: 'Skill groups' },
];

// Languages: replace the level text with your own. Swahili is a guess, so change it if needed.
const languages = [
  { name: 'English', level: 'REPLACE: e.g. Professional' },
  { name: 'Swahili', level: 'REPLACE: e.g. Native' },
];

// A line taken from your own intro, used as the pull quote
const quote = 'Turning complex requirements into fast, user-friendly products that get results.';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Portrait: faint, moved up so the head sits near the top of the section */}
          <div className="relative h-[460px] md:h-[620px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={spotlight} />
            <img
              src={siteConfig.portrait}
              alt={`Portrait of ${siteConfig.name}`}
              className="pointer-events-none absolute left-1/2 top-0 h-[115%] w-auto max-w-none -translate-x-1/2 object-contain object-top opacity-40"
            />
          </div>

          {/* Content: sits in front of the faint photo */}
          <div className="relative z-10">
            <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// ABOUT</p>
            <h2 className="mt-3 text-4xl font-bold uppercase leading-tight md:text-5xl">
              About <span className="text-[var(--accent)]">me.</span>
            </h2>

            <div className="mt-6 border-l-2 border-[var(--accent)] pl-5">
              <p className="text-[15px] leading-7 text-[var(--muted)]">{siteConfig.intro}</p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <li key={title} className="card-hover p-4">
                  <Icon size={18} className="text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="mt-3 text-xs font-bold uppercase tracking-wide text-[var(--text)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--muted)]">{text}</p>
                </li>
              ))}
            </ul>

            <blockquote className="card-hover mt-6 flex items-start gap-3 p-5">
              <Quote size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <p className="text-sm italic leading-6 text-[var(--muted)]">{quote}</p>
            </blockquote>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[11px] uppercase tracking-wider text-[var(--subtle)]">
                    {stat.label}
                  </dt>
                  <dd className="text-3xl font-bold text-[var(--accent)]">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--subtle)]">
                <Languages size={14} aria-hidden="true" />
                Languages
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {languages.map((lang) => (
                  <li key={lang.name} className="card-hover p-4">
                    <p className="text-sm font-semibold text-[var(--text)]">{lang.name}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">{lang.level}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Skills sit below the About content, still inside the About section */}
        <SkillGroups />
      </div>
    </section>
  );
}