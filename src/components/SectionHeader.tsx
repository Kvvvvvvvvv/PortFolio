interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
