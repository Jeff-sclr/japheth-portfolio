import type { LucideIcon } from 'lucide-react';
import { Code2, Server, Globe, Search, Bot, Cloud, PenLine } from 'lucide-react';

// Edit your skills here. Each group becomes one card.
export const skillGroups: { name: string; icon: LucideIcon; items: string[] }[] = [
  {
    name: 'Frontend',
    icon: Code2,
    items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Tailwind CSS', 'React', 'TypeScript'],
  },
  {
    name: 'Backend & APIs',
    icon: Server,
    items: ['Node.js', 'PHP', 'Python', 'REST APIs', 'MySQL', 'SQL', 'Webhooks'],
  },
  {
    name: 'WordPress & E-commerce',
    icon: Globe,
    items: ['WordPress', 'WooCommerce', 'Custom Themes', 'Plugin Integration', 'Hooks & Filters'],
  },
  {
    name: 'Technical SEO',
    icon: Search,
    items: ['Google Search Console', 'GA4', 'Google Tag Manager', 'Screaming Frog', 'PageSpeed Insights', 'Core Web Vitals'],
  },
  {
    name: 'Automation & AI',
    icon: Bot,
    items: ['n8n', 'AI Agents', 'AI Chatbots', 'Prompt Engineering', 'Telegram Bot API', 'Lark Suite'],
  },
  {
    name: 'Infrastructure',
    icon: Cloud,
    items: ['Git/GitHub', 'VPS Management', 'DNS & Domain Setup', 'DirectAdmin', 'CloudPanel', 'SSH'],
  },
  {
    name: 'Editorial & Research',
    icon: PenLine,
    items: ['Technical Writing', 'Academic Research', 'APA 7th Edition', 'Curriculum Design', 'Quality Assurance'],
  },
];

// Rendered inside the About section, not as its own section
export default function SkillGroups() {
  const lastIndex = skillGroups.length - 1;
  const lastIsAlone = skillGroups.length % 2 === 1;

  return (
    <div id="skills" className="mt-24">
      <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// SKILLS</p>
      <h3 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Technical expertise</h3>

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {skillGroups.map(({ name, icon: Icon, items }, index) => {
          const spanFull = lastIsAlone && index === lastIndex;
          return (
            <li key={name} className={`card-hover p-5 ${spanFull ? 'md:col-span-2' : ''}`}>
              <div className="flex items-center gap-2.5">
                <Icon size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <h4 className="text-sm font-bold text-[var(--text)]">{name}</h4>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${name} skills`}>
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}