import { ArrowRight, Code2, Globe, PenLine, BookOpen, ShieldCheck, Lightbulb, type LucideIcon } from 'lucide-react';

// Edit your services here. Each one becomes a numbered card.
const services: { title: string; description: string; icon: LucideIcon }[] = [
  {
    icon: Code2,
    title: 'Full-Stack Web Development',
    description:
      'Designing, building, and launching responsive websites and custom backend platforms from scratch, handling UI, server logic, testing, and live handover.',
  },
  {
    icon: Globe,
    title: 'Hosting, Domain & Payment Setup',
    description:
      'Configuring domain registration, DNS, SSL, and online payment integrations, including M-Pesa Express, to take web projects smoothly into production.',
  },
  {
    icon: PenLine,
    title: 'Technical & Academic Editing',
    description:
      "Structuring, proofreading, and polishing Master's-level research papers, scripts, and business documents to publication standards (APA 7th and more).",
  },
  {
    icon: BookOpen,
    title: 'Curriculum & Proposal Design',
    description:
      'Translating complex organizational goals into clear, executive-ready training proposals and workshop curricula, such as healthcare communication programs.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance & Document Ops',
    description:
      'Running repeatable review workflows for originality, source verification, formatting consistency, and metadata cleanup before final client delivery.',
  },
  {
    icon: Lightbulb,
    title: 'Educational & Tech Consulting',
    description:
      'Helping clients and organizations clarify requirements, choose practical technical or content solutions, and streamline end-to-end delivery.',
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-[var(--line)] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// SERVICES</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">How I can help</h2>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <li key={service.title} className="service-card flex flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-[var(--accent-warm)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon size={18} className="text-[var(--accent)]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{service.description}</p>

                <a
                  href="#contact"
                  className="glow-hover mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2 text-sm text-[var(--text)]"
                >
                  Get in touch
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}