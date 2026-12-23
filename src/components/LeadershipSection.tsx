import { Users } from 'lucide-react';
import { LEADERSHIP } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Leadership"
          title="Community & Leadership"
          id="leadership-heading"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {LEADERSHIP.map((item) => (
            <SpotlightCard
              key={item.id}
              as="article"
              className="rounded-2xl p-6 hover:-translate-y-1"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-xs font-medium text-[var(--accent)]">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
