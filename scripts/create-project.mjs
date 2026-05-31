#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectName = process.argv[2];

if (!projectName) {
  console.error("\n  Usage: pnpm create:native <project-name>\n  Example: pnpm create:native my-app\n");
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(projectName)) {
  console.error("\n  Project name must be lowercase letters, numbers, and hyphens only.\n");
  process.exit(1);
}

const templateDir = join(__dirname, "..", "templates", "expo-app");
const outputDir = join(process.cwd(), projectName);

if (!existsSync(templateDir)) {
  console.error(`\n  Template not found: ${templateDir}\n  Make sure templates/expo-app/ exists.\n`);
  process.exit(1);
}

if (existsSync(outputDir)) {
  console.error(`\n  Directory already exists: ${projectName}\n`);
  process.exit(1);
}

const slug = projectName.toLowerCase().replace(/[^a-z0-9]/g, "-");
const displayName = projectName
  .split(/[-_]/)
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join(" ");

function replacePlaceholders(content) {
  return content
    .replaceAll("{{PROJECT_NAME}}", projectName)
    .replaceAll("{{PROJECT_SLUG}}", slug)
    .replaceAll("{{PROJECT_DISPLAY_NAME}}", displayName);
}

function walkAndReplace(dir) {
  for (const file of readdirSync(dir)) {
    const filePath = join(dir, file);
    if (statSync(filePath).isDirectory()) {
      walkAndReplace(filePath);
    } else if (filePath.endsWith(".md") || filePath.endsWith(".json") || filePath.endsWith(".ts") || filePath.endsWith(".tsx") || filePath.endsWith(".js")) {
      const content = readFileSync(filePath, "utf8");
      writeFileSync(filePath, replacePlaceholders(content), "utf8");
    }
  }
}

console.log(`\n  Creating project: ${projectName}\n`);
mkdirSync(outputDir, { recursive: true });
cpSync(templateDir, outputDir, { recursive: true });
walkAndReplace(outputDir);

writeFileSync(join(outputDir, ".nvmrc"), "24.16.0\n", "utf8");

const checklistSrc = join(__dirname, "..", "checklists");
if (existsSync(checklistSrc)) {
  const checklistDest = join(outputDir, "docs");
  mkdirSync(checklistDest, { recursive: true });
  cpSync(checklistSrc, checklistDest, { recursive: true });
}

console.log(`  ✓  Created ${projectName}/`);
console.log(`  ✓  Copied checklists to ${projectName}/docs/`);
console.log(`  ✓  Created .nvmrc`);
console.log(`
  Next steps:

    cd ${projectName}
    pnpm install
    pnpm dev          # Start Expo dev server
    pnpm ios          # Run on iOS Simulator (requires Xcode)
    pnpm android      # Run on Android Emulator (requires Android Studio)

  For Expo Go, scan the QR code shown after pnpm dev.
`);
