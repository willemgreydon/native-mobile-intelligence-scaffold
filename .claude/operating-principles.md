# Operating Principles

These principles govern how Claude Code and all AI agents operate in this repository.

## 1. Inspect Before Acting

**Always read before writing.**

```bash
cat <file>                              # Read before editing
ls -la <directory>                      # Check what exists before creating
grep -r "symbol" . --include="*.ts"     # Find references before moving
git diff                                # See uncommitted changes
```

Never assume a file's content. Never assume a directory structure. Always verify.

## 2. Preserve Existing Documentation

The `docs/`, `checklists/`, `blueprints/`, `templates/`, and `scripts/` directories contain **accumulated knowledge**. Do not delete or overwrite without explicit instruction.

**Allowed:** Extend, append, update, reorganize
**Not allowed:** Delete content without moving it somewhere, overwrite with less content

## 3. Prefer Reusable Templates

When creating any pattern that will appear in generated projects, extract it to `templates/`.
When creating any script that will run repeatedly, put it in `scripts/`.
When creating any document that guides a decision, put it in `docs/` or `blueprints/`.

**Ask:** "Will this be useful for the next project?" If yes, make it reusable.

## 4. Use Deterministic Scripts

All scripts in `scripts/` must:
- Produce the same output for the same input
- Print clear status indicators (`✓` or `✗` with label)
- Exit 0 on success, 1 on critical failure
- Never require interactive input during non-interactive use
- Print usage help when called with no arguments

## 5. Separate Scaffold from Pilot

The scaffold is the system. The pilot is the proof-of-concept.

**Scaffold responsibilities:**
- Templates, docs, checklists, scripts, generators, tooling configs

**Pilot responsibilities:**
- Demonstrating patterns, showing screens, running in Expo Go

Do not embed scaffold-specific logic in the pilot app. Do not embed pilot-specific logic in the scaffold templates.

## 6. Keep Native-Specific Constraints Visible

iOS and Android have different requirements. Never paper over them.

**Document platform differences:**
- When a rule applies to iOS only: `// iOS only`
- When a rule applies to Android only: `// Android only`
- When behavior differs: use `Platform.select()` with explicit ios/android keys

## 7. No Fake Production Claims

Do not claim the scaffold is production-ready in a way that implies it can be shipped without customization.

**Correct:** "The scaffold provides a production-ready starting point — customize for your project."
**Wrong:** "Deploy this to the App Store as-is."

The pilot app (`apps/pilot-native/`) is a reference and demonstration, not a shippable product.

## 8. Document Decisions

When you make a non-obvious decision, document it.

**Where to document:**
- Architecture decisions → `.claude/memory/architecture-decisions.md`
- Risks and workarounds → `.claude/memory/known-risks.md`
- Process decisions → relevant section of `CLAUDE.md`
- Platform-specific decisions → relevant `docs/` or `blueprints/` file

## 9. Fail Loudly on Quality Gates

If `pnpm typecheck`, `pnpm lint`, or `pnpm validate` fails, stop and fix before continuing.
Do not skip quality gates to "move faster."

**Quality gate priority:**
1. `pnpm install` — packages resolve correctly
2. `pnpm validate` — scaffold structure is intact
3. `pnpm typecheck` — no TypeScript errors
4. `pnpm lint` — no ESLint violations

## 10. Minimal Surface Area

Do not add complexity without a clear, demonstrated use case.

**Before adding a new file:** Can this live in an existing file?
**Before adding a new package:** Can this live in an existing package?
**Before adding a new dependency:** What does this cost in bundle size and maintenance?
**Before adding a new script:** Is this used more than once?
