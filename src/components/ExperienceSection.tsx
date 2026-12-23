import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Experience"
          title="Industry Experience"
          subtitle="Hands-on engineering across enterprise software development and network security."
          id="experience-heading"
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-[var(--border-strong)] sm:left-3.5"
          />
          {/* Animated GSAP progress line */}
          <div
            aria-hidden="true"
            className="timeline-progress absolute bottom-2 left-2 top-2 w-px origin-top bg-[var(--accent)] sm:left-3.5"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="timeline-card relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.45rem] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-page)] shadow-[0_0_12px_rgba(34,211,238,0.45)] sm:-left-[2.1rem]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </span>

                <SpotlightCard as="article" className="rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 text-[var(--accent)]">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-mono text-xs font-medium uppercase tracking-wider">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-secondary)]">
                        {exp.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
