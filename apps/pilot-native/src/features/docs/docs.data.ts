export type DocSection = {
  id: string;
  title: string;
  description: string;
  path: string;
  badge: string;
  items: string[];
};

export const docSections: DocSection[] = [
  {
    id: "ios",
    title: "iOS Documentation",
    description: "iOS setup, signing, provisioning, and App Store submission guides",
    path: "docs/ios/",
    badge: "iOS",
    items: ["iOS Setup & Toolchain", "Signing & Provisioning"],
  },
  {
    id: "android",
    title: "Android Documentation",
    description: "Android setup, keystore, and Google Play submission guides",
    path: "docs/android/",
    badge: "Android",
    items: ["Android Setup", "Signing & Keystore"],
  },
  {
    id: "shared",
    title: "Shared Architecture",
    description: "Project overview, architecture maps, and permission matrices",
    path: "docs/shared/",
    badge: "Shared",
    items: ["Project Overview", "Architecture Map", "Permission Matrix"],
  },
  {
    id: "store",
    title: "Store Submission",
    description: "Step-by-step guides for App Store and Google Play submission",
    path: "docs/store/",
    badge: "Store",
    items: ["App Store Submission", "Google Play Submission"],
  },
  {
    id: "qa",
    title: "Quality Assurance",
    description: "Accessibility checklist and QA master release checklist",
    path: "docs/qa/",
    badge: "QA",
    items: ["Accessibility Checklist", "QA Master Checklist"],
  },
  {
    id: "release",
    title: "Release Operations",
    description: "iOS and Android release runbooks for every store submission cycle",
    path: "docs/release/",
    badge: "Release",
    items: ["iOS Release Runbook", "Android Release Runbook"],
  },
  {
    id: "analytics",
    title: "Analytics & Observability",
    description: "Event taxonomy and analytics baseline for consistent instrumentation",
    path: "docs/analytics/",
    badge: "Analytics",
    items: ["Event Taxonomy"],
  },
  {
    id: "security",
    title: "Security",
    description: "Secure development policy and AI agent usage guidelines",
    path: "docs/security · docs/ai-agent",
    badge: "Security",
    items: ["Secure Development", "AI Agent Policy"],
  },
  {
    id: "design-system",
    title: "Design System",
    description: "Native design system baseline and platform-specific interaction standards",
    path: "docs/design-system/",
    badge: "Design",
    items: ["Native Design System Baseline"],
  },
];
