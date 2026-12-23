import { SKILL_GROUPS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SkillIcon } from './SkillIcon';
import { SpotlightCard } from './SpotlightCard';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Skills"
          title="Technical Stack"
          subtitle="Core AI/ML frameworks, full-stack technologies, and security fundamentals."
          id="skills-heading"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <SpotlightCard
              key={group.category}
              className={`rounded-2xl p-6 ${
                idx === 0 ? 'border-[var(--accent-border)]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                {idx === 0 && (
                  <span className="accent-pill rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                    Primary
                  </span>
                )}
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5 ${
                      idx === 0
                        ? 'accent-pill'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <SkillIcon name={skill} />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
