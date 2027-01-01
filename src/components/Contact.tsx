import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { siteConfig } from '../config/site';
import { SocialIcon, socialLinks } from './SocialIcons';

type Status = 'idle' | 'sending' | 'success' | 'error';
type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = 'Please enter your name.';
  if (!fields.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!fields.subject.trim()) errors.subject = 'Please enter a subject.';
  if (fields.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

const fieldBase =
  'w-full rounded-xl border bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--subtle)] outline-none transition-colors focus:border-[var(--accent)]';

export default function Contact() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const formspreeReady = !siteConfig.contact.formspreeId.startsWith('REPLACE');
  const phoneHref = `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`;

  const update =
    (key: keyof Fields) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!formspreeReady) {
      setStatus('error');
      setServerMessage('The contact form is not connected yet. Please email me directly.');
      return;
    }

    setStatus('sending');
    setServerMessage('');

    try {
      const response = await fetch(`https://formspree.io/f/${siteConfig.contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, _subject: `Portfolio enquiry: ${fields.subject}` }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setStatus('success');
      setFields(emptyFields);
    } catch {
      setStatus('error');
      setServerMessage('Something went wrong. Please try again, or email me directly.');
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--line)] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.2em] text-[var(--accent)]">// LET'S WORK TOGETHER</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Contact</h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          {/* Details */}
          <div>
            <h3 className="text-2xl font-bold">Let&apos;s talk about your project</h3>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--muted)]">
              Need a website built, technical SEO optimized, or workflows automated with AI? Message me and
              we can talk through your project and find the right solution.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="service-card flex items-center gap-4 p-5 transition-colors hover:text-[var(--accent)]"
              >
                <Mail size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--subtle)]">Email</p>
                  <p className="break-all text-sm font-semibold">{siteConfig.contact.email}</p>
                </div>
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <a href={phoneHref} className="service-card flex items-center gap-4 p-5 transition-colors hover:text-[var(--accent)]">
                  <Phone size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--subtle)]">Phone</p>
                    <p className="text-sm font-semibold">{siteConfig.contact.phone}</p>
                  </div>
                </a>
                <div className="service-card flex items-center gap-4 p-5">
                  <MapPin size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--subtle)]">Location</p>
                    <p className="text-sm font-semibold">{siteConfig.contact.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-8 flex items-center gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--subtle)]">
                  Follow me
                </span>
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="glow-hover flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--text)]"
                  >
                    <SocialIcon name={s.name} size={16} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="service-card p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="sr-only">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={`${fieldBase} ${errors.name ? 'border-red-500/70' : 'border-[var(--line)]'}`}
                />
                <p id="name-error" aria-live="polite" className="mt-1 min-h-[1rem] text-xs text-red-400">
                  {errors.name}
                </p>
              </div>

              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Your email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`${fieldBase} ${errors.email ? 'border-red-500/70' : 'border-[var(--line)]'}`}
                />
                <p id="email-error" aria-live="polite" className="mt-1 min-h-[1rem] text-xs text-red-400">
                  {errors.email}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className="sr-only">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                value={fields.subject}
                onChange={update('subject')}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={`${fieldBase} ${errors.subject ? 'border-red-500/70' : 'border-[var(--line)]'}`}
              />
              <p id="subject-error" aria-live="polite" className="mt-1 min-h-[1rem] text-xs text-red-400">
                {errors.subject}
              </p>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Your message"
                value={fields.message}
                onChange={update('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldBase} resize-none ${errors.message ? 'border-red-500/70' : 'border-[var(--line)]'}`}
              />
              <p id="message-error" aria-live="polite" className="mt-1 min-h-[1rem] text-xs text-red-400">
                {errors.message}
              </p>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#03130f] shadow-[0_0_30px_rgba(25,179,148,0.35)] transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send message
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>

            <div aria-live="polite" className="mt-4 min-h-[1.5rem] text-sm">
              {status === 'success' && (
                <p className="flex items-center gap-2 text-[var(--accent)]">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Thanks, your message has been sent. I&apos;ll reply soon.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-red-400">
                  <AlertCircle size={16} aria-hidden="true" />
                  {serverMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}