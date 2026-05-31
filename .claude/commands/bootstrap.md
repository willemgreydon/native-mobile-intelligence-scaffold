# Command: Bootstrap

## Purpose
Set up the scaffold from scratch on a new machine.

## When to run
First setup after cloning, or when switching machines.

## Commands
```bash
# 1. Clone
git clone <repo-url> native-mobile-intelligence-scaffold
cd native-mobile-intelligence-scaffold

# 2. Node version
nvm install 24   # if not already installed
nvm use          # reads .nvmrc

# 3. Enable pnpm via corepack
corepack enable

# 4. Install all workspace dependencies
pnpm install

# 5. Verify scaffold
pnpm validate

# 6. Check toolchain
pnpm doctor

# 7. Start pilot app
pnpm dev:pilot
```

## Expected successful output
```
pnpm validate:
  Results: 35 passed, 0 failed
  Scaffold is valid and ready to use.

pnpm doctor:
  ✓  Node.js — v24.x.x
  ✓  pnpm — 11.x.x
  ✓  Root package.json — found
  ✓  Pilot app exists — found
```

## Failure interpretation
- `pnpm install` fails → check Node version (`nvm use`) and network
- `pnpm validate` fails → missing scaffold files, check error output
- `pnpm doctor` shows missing tools → follow local-development-setup.md

## Next step
Run `pnpm dev:pilot` and scan QR code with Expo Go.
