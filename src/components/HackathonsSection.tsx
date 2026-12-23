import { Trophy } from 'lucide-react';
import { HACKATHON_WINS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function HackathonsSection() {
  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Hackathons"
          title="Hackathon & CTF Wins"
          subtitle="Proven execution under tight deadlines across national and international competitions."
          id="hackathons-heading"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {HACKATHON_WINS.map((win) => (
            <SpotlightCard
              key={win.id}
              as="article"
              className="rounded-2xl p-6 hover:-translate-y-1"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="accent-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold">
                    <Trophy className="h-3.5 w-3.5" />
                    {win.placement}
                  </span>
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    of {win.scale}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                  {win.event}
                </h3>
                {win.organizer && (
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {win.organizer}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {win.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
