import { lazy, Suspense, useState } from 'react';
import {
  ArrowDownRight,
  Briefcase,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Trophy,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { SpotlightCard } from './SpotlightCard';

const NeuralBackground = lazy(() =>
  import('./NeuralBackground').then((mod) => ({ default: mod.NeuralBackground }))
);

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="hero-grid-bg relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <Suspense fallback={null}>
        <NeuralBackground theme={theme} />
      </Suspense>

      {/* Subtle readability gradient over canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg-page)]/35 via-[var(--bg-page)]/55 to-[var(--bg-page)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & CTAs */}
          <div className="lg:col-span-7">
            {/* Status badge */}
            <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md sm:text-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span>{PROFILE.status}</span>
            </div>

            {/* Name & Headline */}
            <h1 className="hero-stagger hero-name-gradient font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              {PROFILE.name}
            </h1>
            <p className="hero-stagger mt-3 font-display text-xl font-semibold text-[var(--accent)] sm:text-2xl lg:text-3xl">
              {PROFILE.headline}
            </p>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Building multimodal AI systems, real-time computer vision applications, and security-first full-stack software.
            </p>

            {/* Location metadata */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2.5 py-1 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2.5 py-1 backdrop-blur-sm">
                Open to: {PROFILE.openToLocations}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Keerthivasan_E_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-5 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </div>
          </div>

          {/* Right Column: Recruiter Quick-Scan Snapshot */}
          <div className="hero-stagger lg:col-span-5">
            <SpotlightCard className="rounded-2xl bg-[var(--bg-surface)]/85 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    Candidate Snapshot
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  VIT Chennai &apos;27
                </span>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Experience
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      SDE Intern · Walmart Global Tech
                    </dd>
                    <dd className="text-xs text-[var(--text-muted)]">
                      Networking Intern · DAE (MAPS)
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Education
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      B.Tech CSE · CGPA 9.00
                    </dd>
                    <dd className="text-xs text-[var(--text-muted)]">
                      Graduating May 2027
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Trophy className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Competitive Track Record
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      1st GLYTCH (100+) · 1st Cybernix CTF (50+)
                    </dd>
                    <dd className="text-xs text-[var(--text-muted)]">
                      Top 15 HackSky International (600+ teams)
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Quick copy email */}
              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/80 px-3.5 py-2.5">
                <span className="truncate font-mono text-xs text-[var(--text-secondary)]">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
