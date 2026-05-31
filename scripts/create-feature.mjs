#!/usr/bin/env node
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join } from "path";

const featureName = process.argv[2];

if (!featureName) {
  console.error("\n  Usage: pnpm create:feature <feature-name>\n  Example: pnpm create:feature user-profile\n");
  process.exit(1);
}

if (!/^[a-z0-9-]+$/.test(featureName)) {
  console.error("\n  Feature name must be lowercase letters, numbers, and hyphens only.\n");
  process.exit(1);
}

const featureDir = join(process.cwd(), "apps/pilot-native/src/features", featureName);

if (existsSync(featureDir)) {
  console.error(`\n  Feature already exists: ${featureDir}\n`);
  process.exit(1);
}

const camelName = featureName.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const PascalName = camelName.charAt(0).toUpperCase() + camelName.slice(1);

mkdirSync(featureDir, { recursive: true });

writeFileSync(join(featureDir, `${featureName}.data.ts`), `export type ${PascalName}Item = {
  id: string;
  label: string;
  description: string;
  status: "active" | "inactive" | "pending";
};

export const ${camelName}Items: ${PascalName}Item[] = [
  {
    id: "${featureName}-1",
    label: "Example Item",
    description: "Description of example item",
    status: "active",
  },
];
`);

writeFileSync(join(featureDir, `${featureName}.types.ts`), `// Types for the ${featureName} feature
export type ${PascalName}Status = "active" | "inactive" | "pending";

export type ${PascalName}Config = {
  enabled: boolean;
};
`);

writeFileSync(join(featureDir, "README.md"), `# Feature: ${PascalName}

## Purpose
[Describe what this feature does and why it exists]

## Data
\`${featureName}.data.ts\` contains the data types and static/mock data.

## Usage
\`\`\`tsx
import { ${camelName}Items } from "@/features/${featureName}/${featureName}.data";
\`\`\`

## Screens
[Link to any screens that use this feature]
`);

console.log(`\n  ✓  Created feature: ${featureName}/`);
console.log(`  ✓  ${featureName}.data.ts`);
console.log(`  ✓  ${featureName}.types.ts`);
console.log(`  ✓  README.md`);
console.log(`\n  Next: Create a screen with pnpm create:screen ${featureName}\n`);
