import { Briefcase, GraduationCap } from 'lucide-react';

// Edit your experience and education here.
const experience = [
  {
    role: 'Founder & Full-Stack Developer',
    organization: 'ThesisArcPro',
    period: 'April 2026 – Present',
    points: [
      'Built, deployed, and maintained thesisarcpro.com, owning front-end UI, backend server workflows, and domain/hosting setup.',
      'Integrated digital payment and billing flows, including M-Pesa Express, and handled client onboarding end to end.',
      'Managed technical SEO fundamentals: clean URLs, site structure, metadata, and performance checks.',
      'Used AI-assisted workflows for research, debugging, refactoring, and faster feature iteration.',
    ],
  },
  {
    role: 'Freelance Academic Writer, Editor & Educational Consultant',
    organization: 'Independent',
    period: 'April 2024 – Present',
    points: [
      "Delivered Master's-level research papers, scripts, and structured proposals, including a healthcare communication workshop, on tight deadlines.",
      'Enforced APA 7th formatting, source verification, and originality and QA checks before client handover.',
      'Worked directly with clients to clarify scope, revise drafts, and keep deliverable quality consistent.',
    ],
  },
];

const education = [
  {
    qualification: 'M.Sc. in Computer Science',
    institution: 'University of the People (UoPeople)',
    period: '2026 – Present',
    detail:
      'Currently pursuing graduate-level study in computer science, applying advanced software engineering and systems concepts directly to live projects.',
  },
  {
    qualification: 'B.Sc. in Computer Science',
    institution: 'Egerton University',
    period: '2019 – 2023',
    detail:
      'Built core foundations in algorithms, programming, databases, and software development.',
  },
];

type TimelineItem = {
  kind: 'work' | 'study';
  title: string;
  subtitle: string;
  period: string;
  points?: string[];
  detail?: string;
};

// Work and education share one timeline, with experience first
const items: TimelineItem[] = [
  ...experience.map((job) => ({
    kind: 'work' as const,
    title: job.role,
    subtitle: job.organization,
    period: job.period,
    points: job.points,
  })),
  ...education.map((edu) => ({
    kind: 'study' as const,
    title: edu.qualification,
    subtitle: edu.institution,
    period: edu.period,
    detail: edu.detail,
  })),
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-6 pb-24 pt-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// EXPERIENCE</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Experience & education</h2>

        <ol className="relative mt-10 border-l border-[var(--line)] pl-8 md:pl-10">
          {items.map((item) => {
            const Icon = item.kind === 'work' ? Briefcase : GraduationCap;
            return (
              <li key={`${item.title}-${item.subtitle}`} className="relative mb-6 last:mb-0">
                {/* Dot on the timeline line */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] top-7 h-3 w-3 rounded-full bg-[var(--accent)] md:-left-[45px]"
                />

                <div className="service-card p-7">
                  <div className="flex items-start gap-3">
                    <Icon size={20} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-bold text-[var(--text)]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{item.subtitle}</p>
                      <p className="mt-2 text-xs font-medium text-[var(--accent-warm)]">{item.period}</p>
                    </div>
                  </div>

                  {item.points && (
                    <ul className="mt-4 space-y-2">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.detail && (
                    <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}