#!/usr/bin/env node
// Interactive scaffold helper — wraps create-native-project.mjs with prompts
import { createInterface } from "readline";
import { spawnSync } from "child_process";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const rl = createInterface({ input: process.stdin, output: process.stdout });

function prompt(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

console.log("\n  Native Mobile Intelligence Scaffold — Project Generator\n");

(async () => {
  const name = await prompt("  Project name (lowercase, hyphens): ");
  rl.close();

  if (!name.trim()) {
    console.error("\n  Project name is required.\n");
    process.exit(1);
  }

  const script = join(__dirname, "..", "scripts", "create-project.mjs");
  const result = spawnSync(process.execPath, [script, name.trim()], { stdio: "inherit" });
  process.exit(result.status ?? 0);
})();
