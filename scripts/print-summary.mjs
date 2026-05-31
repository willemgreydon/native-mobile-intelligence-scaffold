#!/usr/bin/env node
import { existsSync, readFileSync } from "fs";
import { join } from "path";

const root = process.cwd();
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

console.log(`
╔══════════════════════════════════════════════════════════════╗
║        Native Mobile Intelligence Scaffold                   ║
║        v${(pkg.version || "0.1.0").padEnd(51)}    ║
╚══════════════════════════════════════════════════════════════╝

  COMMANDS

  Development
  ─────────────────────────────────────────────────
  pnpm dev:pilot          Start Expo pilot app
  pnpm ios                Run on iOS Simulator
  pnpm android            Run on Android Emulator
  pnpm web                Run in browser
  pnpm dev:web            Start Next.js web interface

  Scaffold
  ─────────────────────────────────────────────────
  pnpm create:native      Create a new native app project
  pnpm create:feature     Create a feature module
  pnpm create:screen      Create a new screen
  pnpm scaffold           Interactive project generator

  Quality
  ─────────────────────────────────────────────────
  pnpm validate           Validate scaffold structure
  pnpm doctor             Check local toolchain
  pnpm typecheck          TypeScript check all workspaces
  pnpm lint               ESLint all workspaces
  pnpm format             Prettier format all files
  pnpm clean              Remove build artifacts

  KEY PATHS

  apps/pilot-native/      Expo React Native reference app
  apps/web/               Next.js web reference interface
  docs/                   Intelligence documentation
  checklists/             Release and quality checklists
  blueprints/             Platform reference guides
  templates/              Project and feature templates
  scripts/                Automation scripts
  .claude/                AI operating system
  .agents/                Agent role definitions

  DOCS QUICK LINKS

  docs/local-development-setup.md    ← How to set up your machine
  docs/expo-pilot-workflow.md        ← How to work with the pilot
  docs/scaffold-copy-paste-guide.md  ← How to use the scaffold
  CLAUDE.md                          ← AI operating instructions
  AGENTS.md                          ← Agent role definitions

  STATUS
`);

const checks = [
  ["Root package.json", existsSync(join(root, "package.json"))],
  ["Pilot app", existsSync(join(root, "apps/pilot-native/package.json"))],
  ["Web app", existsSync(join(root, "apps/web/package.json"))],
  ["CLAUDE.md", existsSync(join(root, "CLAUDE.md"))],
  ["AGENTS.md", existsSync(join(root, "AGENTS.md"))],
  [".claude/ system", existsSync(join(root, ".claude/README.md"))],
  [".agents/ system", existsSync(join(root, ".agents/README.md"))],
  ["Checklists", existsSync(join(root, "checklists"))],
  ["Blueprints", existsSync(join(root, "blueprints"))],
  ["Templates", existsSync(join(root, "templates/expo-app"))],
];

for (const [label, ok] of checks) {
  console.log(`  ${ok ? "✓" : "✗"}  ${label}`);
}

console.log(`\n  Run: pnpm validate   for full validation\n`);
