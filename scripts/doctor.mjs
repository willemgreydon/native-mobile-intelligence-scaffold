#!/usr/bin/env node
import { execSync } from "child_process";
import { existsSync } from "fs";
import { join } from "path";

const root = process.cwd();
let passed = 0;
let failed = 0;

function check(label, fn) {
  try {
    const result = fn();
    const display = typeof result === "string" ? result : "";
    console.log(`  ✓  ${label}${display ? ` — ${display}` : ""}`);
    passed++;
    return true;
  } catch {
    console.error(`  ✗  ${label} — not found`);
    failed++;
    return false;
  }
}

function run(cmd) {
  return execSync(cmd, { stdio: "pipe" }).toString().trim().split("\n")[0];
}

console.log("\n  Native Mobile Intelligence Scaffold — Doctor\n");
console.log("  Runtime\n");
check("Node.js", () => process.version);
check("pnpm", () => run("pnpm --version"));
check("npm", () => run("npm --version"));

console.log("\n  iOS toolchain\n");
check("Xcode / xcodebuild", () => run("xcodebuild -version"));
check("xcrun simctl", () => run("xcrun simctl list --json devices available 2>/dev/null | head -c 20") + "...");
check("CocoaPods", () => run("pod --version"));

console.log("\n  Android toolchain\n");
check("Java", () => run("java --version 2>&1"));
check("adb", () => run("adb --version"));
check("Android SDK (ANDROID_HOME)", () => {
  const home = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
  if (!home) throw new Error("ANDROID_HOME not set");
  return home;
});

console.log("\n  Expo toolchain\n");
check("Expo CLI (global)", () => run("expo --version"));
check("Watchman", () => run("watchman --version"));

console.log("\n  Project structure\n");
check("Root package.json", () => existsSync(join(root, "package.json")) ? "found" : (() => { throw new Error(); })());
check("Pilot app exists", () => existsSync(join(root, "apps/pilot-native/package.json")) ? "found" : (() => { throw new Error(); })());
check("docs/ present", () => existsSync(join(root, "docs")) ? "found" : (() => { throw new Error(); })());
check("templates/ present", () => existsSync(join(root, "templates")) ? "found" : (() => { throw new Error(); })());
check("checklists/ present", () => existsSync(join(root, "checklists")) ? "found" : (() => { throw new Error(); })());

console.log(`\n  Results: ${passed} passed, ${failed} failed\n`);
const projectFailed = !existsSync(join(root, "package.json")) || !existsSync(join(root, "apps/pilot-native/package.json"));
if (projectFailed) {
  console.error("  Critical project files missing. Run pnpm install.\n");
  process.exit(1);
}
if (failed > 0) {
  console.log("  Some optional tools are not installed — see docs/native-app-project-system.md\n");
}
