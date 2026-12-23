import { useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ProjectModal } from './ProjectModal';
import { SpotlightCard } from './SpotlightCard';
import { SkillIcon } from './SkillIcon';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [featured, ...secondary] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="reveal-section scroll-mt-20 border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Projects"
          title="Featured Engineering Case Studies"
          subtitle="Select any project to inspect the problem, technical approach, and system architecture."
          id="projects-heading"
        />

        {/* Featured Project #1: Multimodal Deepfake Detection */}
        <SpotlightCard as="article" className="mb-6 rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  01 / FEATURED
                </span>
                {featured.badge && (
                  <span className="accent-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
                    {featured.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                {featured.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {featured.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    <SkillIcon name={t} />
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(featured)}
                  className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Case Study
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${featured.title} source code on GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  GitHub Repo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Inline Architecture Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/90 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    Pipeline Overview
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(featured)}
                    className="font-mono text-[11px] text-[var(--accent)] hover:underline"
                  >
                    Expand →
                  </button>
                </div>
                <ArchitectureDiagram projectId={featured.id} />
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Secondary Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {secondary.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              as="article"
              className="rounded-2xl p-6 hover:-translate-y-1 sm:p-7"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{idx + 2}
                    </span>
                    {project.badge && (
                      <span className="accent-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        <SkillIcon name={t} />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                  >
                    <BookOpen className="h-4 w-4" />
                    Case Study &amp; Architecture
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
