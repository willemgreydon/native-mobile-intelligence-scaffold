import type { Section } from "@/lib/site";

type SystemCardProps = Pick<Section, "badge" | "title" | "description" | "items" | "path">;

export function SystemCard({ badge, title, description, items, path }: SystemCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/40">
      <header className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium tracking-wide text-accent">
          {badge}
        </span>
      </header>
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <ul className="flex flex-col gap-1.5" aria-label={`${title} contents`}>
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-muted/80">
            <span className="h-px w-3 shrink-0 bg-border" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-2">
        <p className="font-mono text-xs text-muted/60">{path}</p>
      </footer>
    </article>
  );
}
