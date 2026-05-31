# Workflow: Bug Fix

## Trigger
A bug is reported in the pilot app or a generated project.

## Inputs
- Bug description and steps to reproduce
- Platform affected (iOS / Android / Both)
- Severity (crash / visual / functional / performance)

## Steps

### 1. Reproduce
```bash
pnpm dev:pilot
# Reproduce the bug on affected platform
# Note exact file and line from stack trace
```

### 2. Diagnose root cause
```bash
pnpm typecheck              # Any type errors?
pnpm lint                   # Any lint warnings related?
cat .claude/troubleshooting.md   # Known issue?
```

### 3. Fix with minimum change
- Fix root cause, not just symptoms
- Do not add `// @ts-ignore` or `any` as workarounds
- Keep change isolated to affected files

### 4. Verify fix
```bash
pnpm typecheck              # Must still pass
pnpm lint                   # Must still pass
# Test fix on affected platform
# Test that unrelated functionality still works (regression)
```

### 5. Document if new
If this was a new issue not in `.claude/troubleshooting.md`, add it:
```bash
# Add to .claude/troubleshooting.md with cause and fix
```

## Quality Gates
- [ ] Bug no longer reproducible
- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] Regression test (adjacent functionality still works)

## Definition of Done
Bug not reproducible on affected platform, quality gates pass.
