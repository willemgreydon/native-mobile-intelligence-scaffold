# Workflow: CI Quality

## Trigger
Every push to main or pull request.

## Steps

### Automated (GitHub Actions)
`.github/workflows/validate.yml` runs:
1. Checkout
2. Setup Node 24
3. `corepack enable`
4. `pnpm install`
5. `pnpm validate`
6. `pnpm typecheck`
7. `pnpm lint`

All steps must pass before merge.

### Manual (before every PR)
```bash
pnpm validate       # Scaffold structure
pnpm typecheck      # TypeScript
pnpm lint           # ESLint
pnpm format:check   # Prettier (informational, don't fail PR)
```

## Quality Gates
- [ ] `pnpm install` exits 0
- [ ] `pnpm validate` — 35/35 passed
- [ ] `pnpm typecheck` — 7/7 workspaces pass
- [ ] `pnpm lint` — 7/7 workspaces pass

## Definition of Done
All CI checks pass. PR can be merged.
