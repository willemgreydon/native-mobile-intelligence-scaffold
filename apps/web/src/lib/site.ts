export const siteConfig = {
  name: "Native Mobile Intelligence Scaffold",
  description: "iOS + Android intelligence documentation system",
  version: "0.1.0",
} as const;

export type Section = {
  id: string;
  badge: string;
  title: string;
  description: string;
  items: readonly string[];
  path: string;
};

export const sections: Section[] = [
  {
    id: "platform-intelligence",
    badge: "iOS / Android",
    title: "Platform Intelligence",
    description:
      "iOS and Android setup, architecture maps, permission matrices, and secure development baselines.",
    items: ["iOS Setup & Toolchain", "Android Setup & Signing", "Architecture Map", "Secure Development"],
    path: "docs/ios · docs/android · docs/shared",
  },
  {
    id: "store-readiness",
    badge: "Store",
    title: "Store Readiness",
    description:
      "Step-by-step submission guides for App Store and Google Play, including metadata, screenshots, and review compliance.",
    items: ["App Store Submission", "Google Play Submission", "Store Metadata", "Review Compliance"],
    path: "docs/store",
  },
  {
    id: "ux-interaction",
    badge: "Design / QA",
    title: "UX & Interaction Standards",
    description:
      "Native design-system baseline, accessibility checklist, and QA master checklist for release sign-off.",
    items: ["Design System Baseline", "Accessibility Checklist", "QA Master Checklist", "Interaction Patterns"],
    path: "docs/design-system · docs/qa",
  },
  {
    id: "release-operations",
    badge: "Release",
    title: "Release Operations",
    description:
      "Runbooks for iOS and Android release cycles, plus build scripts for environment verification and release builds.",
    items: ["iOS Release Runbook", "Android Release Runbook", "Build Scripts", "Environment Verification"],
    path: "docs/release · scripts",
  },
  {
    id: "observability",
    badge: "Analytics",
    title: "Observability",
    description:
      "Event taxonomy, analytics baseline, and security policy to ensure consistent instrumentation from day one.",
    items: ["Event Taxonomy", "Analytics Baseline", "Security Policy", "AI Agent Policy"],
    path: "docs/analytics · docs/security · docs/ai-agent",
  },
  {
    id: "documentation-system",
    badge: "Docs",
    title: "Documentation System",
    description:
      "Reusable templates for iOS, Android, React Native, and Flutter projects, plus shared project scaffolding.",
    items: ["iOS Templates", "Android Templates", "React Native Templates", "Flutter Templates"],
    path: "templates · docs/shared",
  },
];

export const resources = [
  {
    id: "docs",
    title: "Documentation Library",
    description:
      "12 topic areas covering iOS, Android, store submission, QA, security, analytics, and more.",
    detail: "12 areas",
    path: "docs/",
  },
  {
    id: "templates",
    title: "Code Templates",
    description:
      "Ready-to-copy templates for iOS Swift, Android Kotlin, React Native, and Flutter projects.",
    detail: "4 platforms",
    path: "templates/",
  },
  {
    id: "scripts",
    title: "Build Scripts",
    description:
      "Shell scripts for environment verification, iOS derived data cleanup, and Android release builds.",
    detail: "3 scripts",
    path: "scripts/",
  },
] as const;
