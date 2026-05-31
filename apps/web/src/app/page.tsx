import { siteConfig, sections, resources } from "@/lib/site";
import { SystemCard } from "@/components/system/SystemCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-mono text-xs text-muted">native-mobile-intelligence-scaffold</span>
          <span className="font-mono text-xs text-muted">v{siteConfig.version}</span>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-border" aria-labelledby="hero-heading">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-mono text-xs text-muted">Intelligence Scaffold</span>
              </div>
              <h1
                id="hero-heading"
                className="mb-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl"
              >
                Native Mobile
                <br />
                Intelligence Scaffold
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-muted">
                {siteConfig.description}. A repeatable intelligence layer for iOS, Android, React Native,
                and Flutter projects — from toolchain setup through store submission.
              </p>
              <div className="flex flex-wrap gap-3">
                {(["iOS", "Android", "React Native", "Flutter", "App Store", "Google Play"] as const).map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Intelligence domains */}
        <section className="border-b border-border" aria-labelledby="domains-heading">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-10">
              <h2 id="domains-heading" className="text-xs font-semibold uppercase tracking-widest text-muted">
                Intelligence Domains
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <SystemCard key={section.id} {...section} />
              ))}
            </div>
          </div>
        </section>

        {/* Resources */}
        <section className="border-b border-border" aria-labelledby="resources-heading">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-10">
              <h2
                id="resources-heading"
                className="text-xs font-semibold uppercase tracking-widest text-muted"
              >
                Repository Resources
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-sm font-semibold text-foreground">{resource.title}</h3>
                    <span className="shrink-0 rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted">
                      {resource.detail}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{resource.description}</p>
                  <p className="mt-auto font-mono text-xs text-accent/70">{resource.path}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick start */}
        <section aria-labelledby="quickstart-heading">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-10">
              <h2
                id="quickstart-heading"
                className="text-xs font-semibold uppercase tracking-widest text-muted"
              >
                Quick Start
              </h2>
            </div>
            <ol className="flex max-w-lg flex-col gap-4">
              {[
                "Fill out docs/shared/00-project-overview.md",
                "Complete the privacy and permission matrix",
                "Run scripts/verify-native-env.sh before first release work",
                "Follow iOS and Android release runbooks for every store submission",
              ].map((step, i) => (
                <li key={step} className="flex gap-4 text-sm text-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-xs text-accent">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <p className="font-mono text-xs text-muted/60">Native Mobile Intelligence Scaffold</p>
          <p className="font-mono text-xs text-muted/60">docs · templates · scripts</p>
        </div>
      </footer>
    </div>
  );
}
