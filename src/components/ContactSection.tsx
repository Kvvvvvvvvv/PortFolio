import { type FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill out your name, email, and message.');
      return;
    }

    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === 'your_web3forms_access_key_here') {
      setStatus('error');
      setFeedback(
        'Form key is not configured yet (add VITE_WEB3FORMS_ACCESS_KEY in .env). You can reach me directly at keerthivasaneofficial@gmail.com.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio inquiry from ${name.trim()}`,
          from_name: name.trim(),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && data.success) {
        setStatus('success');
        setFeedback('Message sent successfully. Thank you for reaching out!');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(
          data.message || 'Could not send message. Please email me directly instead.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Network error while sending. Please email me directly at keerthivasaneofficial@gmail.com.');
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.links.github, icon: GitHubIcon, handle: 'Kvvvvvvvvv' },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedInIcon, handle: 'keerthivasan-e' },
    { label: 'LeetCode', href: PROFILE.links.leetcode, icon: Code2, handle: 'blockshiftby1310' },
    { label: 'TryHackMe', href: PROFILE.links.tryhackme, icon: Shield, handle: 'Keerthivasan1310' },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-section scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 / Contact"
          title="Get in Touch"
          subtitle="Open to internships (Jan–Jun 2027) and full-time AI / SDE roles from January 2027 in Chennai and Bangalore."
          id="contact-heading"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Direct Channels
              </h3>

              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={PROFILE.emailHref}
                    className="group flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="break-all font-medium">{PROFILE.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="font-mono font-medium">{PROFILE.phone}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    {PROFILE.location}{' '}
                    <span className="text-[var(--text-muted)]">
                      (Open to {PROFILE.openToLocations})
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Profiles
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {socialLinks.map(({ label, href, icon: Icon, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {label}
                        </p>
                        <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                          {handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Have a role, internship, or project in mind? Drop a note below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Honeypot */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or opportunity..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
