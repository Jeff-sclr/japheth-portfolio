import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, X, Workflow } from 'lucide-react';
import { siteConfig, type Project } from '../config/site';

// Application and automation projects. Add or edit entries here.
const automationProjects: { name: string; status: string; tags: string[]; description: string }[] = [
  {
    name: 'ThesisArcPro Payment & Domain Infrastructure',
    status: 'Live / Public',
    tags: ['M-Pesa Express', 'DNS', 'Hosting'],
    description:
      'Configured domain registration, SSL, and automated payment workflows for ThesisArcPro, enabling seamless online client billing.',
  },
  {
    name: "Master's-Level Research & Dimension of Wellness Paper",
    status: 'Not public',
    tags: ['Graduate Research', 'APA 7th', 'Synthesis'],
    description:
      'Produced a publication-grade research deliverable translating complex wellness frameworks into structured, evidence-backed arguments.',
  },
  {
    name: 'Script Writing & Content Development Portfolio',
    status: 'Not public',
    tags: ['Script Writing', 'Storytelling', 'Editorial'],
    description:
      'Delivered structured video and presentation scripts tailored to audience retention and clear message hierarchy.',
  },
  {
    name: 'Technical & Academic Quality Assurance Workflow',
    status: 'Internal app',
    tags: ['AI Detection Checks', 'Originality QA', 'Editing'],
    description:
      'Built a repeatable review checklist combining research verification and originality screening to ensure zero-error client submissions.',
  },
  {
    name: 'Business Compliance & Invoicing System',
    status: 'Internal app',
    tags: ['KRA eTIMS/Tax', 'Billing', 'Operations'],
    description:
      'Streamlined online transaction tracking and tax-compliant invoicing for ThesisArcPro, keeping business records audit-ready.',
  },
  {
    name: 'Custom Word & Document Metadata Sanitizer',
    status: 'Internal app',
    tags: ['Microsoft Word', 'Privacy', 'Document Ops'],
    description:
      'Standardized author-property stripping and metadata cleanup across client deliverables to protect anonymity and maintain professional polish.',
  },
];

// Each card sticks this many pixels lower than the one before it,
// so the top edge of every earlier card stays visible behind the next one.
const STACK_STEP = 14;
const STACK_START = 96;

// Each earlier card is this many pixels narrower on each side than the card in front of it.
const SIDE_STEP = 18;

// Shows the screenshot if it exists, otherwise a neutral placeholder
function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex aspect-[16/10] items-center justify-center border border-[var(--line)] bg-[var(--bg)] text-xs text-[var(--subtle)]"
        style={{ borderRadius: 18 }}
      >
        Screenshot placeholder
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="aspect-[16/10] w-full border border-[var(--line)] object-cover object-top"
      style={{ borderRadius: 18 }}
    />
  );
}

function ProjectCard({
  project,
  number,
  onOpen,
}: {
  project: Project;
  number: string;
  onOpen: (project: Project) => void;
}) {
  return (
    <article className="project-card relative flex h-full flex-col gap-6 p-7 md:flex-row md:gap-8 md:p-9">
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="text-6xl font-black leading-none text-[var(--subtle)]">{number}</span>
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-wider text-[var(--muted)]">
                {project.category}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[var(--text)]">{project.name}</h3>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium ${
              project.isPublic
                ? 'border-[var(--accent)]/40 text-[var(--accent)]'
                : 'border-[var(--line)] text-[var(--subtle)]'
            }`}
          >
            {project.isPublic ? 'Live' : 'Private'}
          </span>
        </div>

        <p className="mt-5 text-sm leading-6 text-[var(--muted)]">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.name}`}>
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--text)]"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="glow-hover rounded-full border border-[var(--line)] px-5 py-2 text-sm text-[var(--text)]"
          >
            Case study
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-hover inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2 text-sm text-[var(--text)]"
            >
              <ExternalLink size={14} aria-hidden="true" />
              View website
            </a>
          )}
        </div>
      </div>

      <div className="md:w-[55%]">
        <ProjectImage src={project.image} alt={`Screenshot of ${project.name}`} />
      </div>
    </article>
  );
}

// One sticky card. Its width is set directly and it is centered with auto margins,
// so it sits exactly in the middle of the column.
function StackedProject({
  project,
  number,
  top,
  inset,
  onOpen,
}: {
  project: Project;
  number: string;
  top: number;
  inset: number;
  onOpen: (project: Project) => void;
}) {
  return (
    <div
      className="relative pb-[18vh]"
      style={{
        position: 'sticky',
        top: `${top}px`,
        width: `calc(100% - ${inset * 2}px)`,
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      <ProjectCard project={project} number={number} onOpen={onOpen} />
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="project-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[var(--accent)]">
              {project.category}
            </p>
            <h3 id="project-title" className="mt-1 text-2xl font-bold">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="glow-hover rounded-full border border-[var(--line)] p-2"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectImage src={project.image} alt={`Screenshot of ${project.name}`} />
        </div>

        <div className="mt-6 space-y-5 text-sm leading-6">
          <section>
            <h4 className="text-xs uppercase tracking-wider text-[var(--subtle)]">Overview</h4>
            <p className="mt-2 text-[var(--muted)]">{project.description}</p>
          </section>
          <section>
            <h4 className="text-xs uppercase tracking-wider text-[var(--subtle)]">My role</h4>
            <p className="mt-2 text-[var(--muted)]">{project.role}</p>
          </section>
          <section>
            <h4 className="text-xs uppercase tracking-wider text-[var(--subtle)]">Result</h4>
            <p className="mt-2 text-[var(--muted)]">{project.achievement}</p>
          </section>
          <section>
            <h4 className="text-xs uppercase tracking-wider text-[var(--subtle)]">Technologies</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-hover mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2 text-sm text-[var(--text)]"
          >
            <ExternalLink size={14} aria-hidden="true" />
            Visit website
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(siteConfig.projects.map((p) => p.category)))],
    [],
  );
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const visible =
    active === 'All'
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="scroll-mt-24 px-6 pb-24 pt-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// PROJECTS</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Featured projects.</h2>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={active === cat}
              onClick={() => setActive(cat)}
              className={`glow-hover rounded-full border px-4 py-2 text-sm transition-colors ${
                active === cat
                  ? 'border-[var(--accent)] text-[var(--accent)]'
                  : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stacked cards: each card is centered, slightly narrower than the one in front,
            and sits a little lower, so the earlier cards show as arcs above it */}
        <div className="mt-8">
          {visible.map((project, i) => (
            <StackedProject
              key={project.id}
              project={project}
              number={String(i + 1).padStart(2, '0')}
              top={STACK_START + i * STACK_STEP}
              inset={(visible.length - 1 - i) * SIDE_STEP}
              onOpen={setSelected}
            />
          ))}
        </div>

        {automationProjects.length > 0 && (
          <div className="mt-24">
            <h3 className="text-2xl font-bold">Applications & automation projects</h3>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {automationProjects.map((item) => (
                <li key={item.name} className="card-hover p-5">
                  <div className="flex items-center gap-3">
                    <Workflow size={18} className="text-[var(--accent)]" aria-hidden="true" />
                    <h4 className="text-sm font-bold text-[var(--text)]">{item.name}</h4>
                    <span className="ml-auto rounded-full border border-[var(--line)] px-2.5 py-0.5 text-[11px] text-[var(--subtle)]">
                      {item.status}
                    </span>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[11px] text-[var(--text)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] leading-6 text-[var(--muted)]">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-12 text-xs text-[var(--subtle)]">
          Private projects are described by their function and scope of work, without disclosing client or internal details.
        </p>
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
}