#!/usr/bin/env node
import { rmSync, existsSync } from "fs";
import { join } from "path";

const root = process.cwd();

const CLEAN_TARGETS = [
  "apps/web/.next",
  "apps/web/out",
  "apps/pilot-native/.expo",
  "apps/pilot-native/dist",
  "apps/pilot-native/android/build",
  "apps/pilot-native/ios/build",
  "apps/pilot-native/ios/Pods",
  ".turbo",
];

console.log("\n  Cleaning build artifacts...\n");

let removed = 0;
for (const target of CLEAN_TARGETS) {
  const fullPath = join(root, target);
  if (existsSync(fullPath)) {
    rmSync(fullPath, { recursive: true, force: true });
    console.log(`  ✓  Removed ${target}`);
    removed++;
  }
}

if (removed === 0) {
  console.log("  Nothing to clean.");
}
console.log(`\n  Done — ${removed} targets removed.\n`);
