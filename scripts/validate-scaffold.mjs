#!/usr/bin/env node
import { existsSync, readFileSync } from "fs";
import { join } from "path";

const root = process.cwd();
let passed = 0;
let failed = 0;

function check(label, condition) {
  if (condition) {
    console.log(`  ✓  ${label}`);
    passed++;
  } else {
    console.error(`  ✗  ${label}`);
    failed++;
  }
}

console.log("\n  Native Mobile Intelligence Scaffold — Validate\n");

console.log("  Required directories\n");
for (const dir of [
  "apps", "packages", "docs", "scripts", "templates",
  "blueprints", "checklists", "generators", "tooling",
  ".claude", ".agents",
]) {
  check(`${dir}/`, existsSync(join(root, dir)));
}

console.log("\n  AI operating system\n");
check("CLAUDE.md", existsSync(join(root, "CLAUDE.md")));
check("AGENTS.md", existsSync(join(root, "AGENTS.md")));
check(".claude/README.md", existsSync(join(root, ".claude/README.md")));
check(".claude/project-context.md", existsSync(join(root, ".claude/project-context.md")));
check(".claude/operating-principles.md", existsSync(join(root, ".claude/operating-principles.md")));
check(".claude/native-app-rules.md", existsSync(join(root, ".claude/native-app-rules.md")));
check(".claude/quality-gates.md", existsSync(join(root, ".claude/quality-gates.md")));
check(".agents/README.md", existsSync(join(root, ".agents/README.md")));
check(".agents/architect.md", existsSync(join(root, ".agents/architect.md")));
check(".agents/ios-engineer.md", existsSync(join(root, ".agents/ios-engineer.md")));

console.log("\n  Required docs\n");
for (const f of [
  "docs/ios/ios-setup.md",
  "docs/android/android-setup.md",
  "docs/shared/00-project-overview.md",
  "docs/qa/accessibility-checklist.md",
  "docs/release/release-runbook-ios.md",
  "docs/release/release-runbook-android.md",
  "docs/analytics/event-taxonomy.md",
  "docs/security/secure-development.md",
]) {
  check(f, existsSync(join(root, f)));
}

console.log("\n  Pilot app\n");
check("apps/pilot-native/package.json", existsSync(join(root, "apps/pilot-native/package.json")));
check("apps/pilot-native/app/_layout.tsx", existsSync(join(root, "apps/pilot-native/app/_layout.tsx")));
check("apps/pilot-native/app/index.tsx", existsSync(join(root, "apps/pilot-native/app/index.tsx")));
check("apps/pilot-native/app.config.ts", existsSync(join(root, "apps/pilot-native/app.config.ts")));
check("apps/pilot-native/src/theme/tokens.ts", existsSync(join(root, "apps/pilot-native/src/theme/tokens.ts")));

console.log("\n  Templates\n");
check("templates/expo-app/", existsSync(join(root, "templates/expo-app")));
check("templates/feature-module/ or react-native-feature/", existsSync(join(root, "templates/feature-module")) || existsSync(join(root, "templates/react-native-feature")));
check("templates/screen/", existsSync(join(root, "templates/screen")));
check("templates/component/", existsSync(join(root, "templates/component")));

console.log("\n  Checklists\n");
for (const f of [
  "checklists/ios-release-checklist.md",
  "checklists/android-release-checklist.md",
  "checklists/accessibility-checklist.md",
  "checklists/privacy-security-checklist.md",
]) {
  check(f, existsSync(join(root, f)));
}

console.log("\n  Blueprints\n");
for (const bp of ["ios", "android", "expo", "release", "store"]) {
  check(`blueprints/${bp}/README.md`, existsSync(join(root, `blueprints/${bp}/README.md`)));
}

console.log("\n  Root scripts\n");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
for (const script of [
  "dev:pilot", "ios", "android", "lint", "typecheck",
  "doctor", "validate", "create:native", "create:feature", "create:screen", "summary",
]) {
  check(`script: ${script}`, !!pkg.scripts?.[script]);
}

console.log(`\n  Results: ${passed} passed, ${failed} failed\n`);
if (failed > 0) {
  console.error("  Scaffold validation failed. Run the setup steps in README.md\n");
  process.exit(1);
}
console.log("  Scaffold is valid and ready to use.\n");
