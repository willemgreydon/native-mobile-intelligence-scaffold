# Prompt: Fix Build

Use this prompt when a build is failing.

---

## Copy-paste prompt

```
A build is failing. Please inspect and fix it.

Build environment:
- Platform: [iOS / Android / Expo / Web]
- Command that failed: [e.g. pnpm ios / pnpm typecheck / pnpm build]
- Error output:
[PASTE FULL ERROR HERE]

Please:
1. Identify the root cause (not just the symptom)
2. Check if there are related issues in .claude/troubleshooting.md
3. Check if the failure is in the scaffold layer (pnpm-workspace.yaml, package.json) or app layer
4. Fix the root cause with the minimal change required
5. Run pnpm validate and pnpm typecheck to confirm the fix works
6. Document the fix in .claude/troubleshooting.md if it's a new issue

Do NOT:
- Use --force or --reset-hard without explaining why
- Skip pnpm in favor of npm
- Add workaround code without understanding the cause
- Suppress TypeScript errors with @ts-ignore
```

---

## Common build failure checklist

Before running the full prompt, check:

```bash
pnpm doctor          # Check toolchain
pnpm validate        # Check scaffold structure
pnpm typecheck       # Check TypeScript
cat apps/pilot-native/package.json | grep expo   # Check Expo version
```

---

## Expo-specific diagnosis

```bash
cd apps/pilot-native
npx expo doctor      # Expo's own doctor checks
npx expo install --fix    # Fix version mismatches
```
