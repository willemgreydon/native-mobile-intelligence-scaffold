# Tooling: Github

GitHub Actions workflows.

`.github/workflows/validate.yml` — runs on every push to main and PR:
- pnpm install
- pnpm validate
- pnpm typecheck
- pnpm lint

`.github/workflows/docs-quality.yml` — runs on docs changes:
- pnpm validate (checks doc file presence)
