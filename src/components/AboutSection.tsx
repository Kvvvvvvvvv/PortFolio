import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="01 / About" title="AI Engineering with a Security Mindset" id="about-heading" />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-7">
            {PROFILE.about.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <SpotlightCard className="rounded-2xl p-6 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Education
              </h3>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {PROFILE.education.map((edu) => (
                <div key={edu.degree} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </p>
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      {edu.score}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>{edu.institution}</span>
                    <span className="font-mono">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
