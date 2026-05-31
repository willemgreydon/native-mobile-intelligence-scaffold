# Troubleshooting

Common issues and their fixes in this scaffold.

---

## No package.json Found

**Error:** `[ERR_PNPM_NO_PKG_MANIFEST] No package.json found`
**Cause:** Running pnpm from wrong directory, or package.json doesn't exist.

```bash
pwd                        # Verify you're in repo root
ls package.json            # Verify it exists
cat package.json           # Verify it has "name" and "scripts"
```

---

## pnpm Workspace Not Found

**Error:** `ERR_PNPM_WORKSPACE_NOT_FOUND`
**Cause:** `pnpm-workspace.yaml` missing or corrupt.

```bash
cat pnpm-workspace.yaml
# Should contain:
# packages:
#   - 'apps/*'
#   - 'packages/*'
```

---

## Expo Dependency Mismatch

**Error:** `React Native version mismatch` or `Incompatible peer deps`
**Cause:** Expo packages must all be the same SDK version.

```bash
cd apps/pilot-native
npx expo install --fix     # Auto-fix to compatible versions
pnpm install
```

---

## Xcode Command Line Tools Missing

**Error:** `xcode-select: error: tool 'xcodebuild' requires Xcode`
```bash
xcode-select --install     # Install CLT
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer  # If Xcode is installed but not selected
```

---

## Android SDK Missing / ANDROID_HOME Not Set

**Error:** `adb: command not found` or `ANDROID_HOME is not set`
```bash
# Add to ~/.zshrc:
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"

source ~/.zshrc
adb --version              # Verify
```

---

## adb Not Found

```bash
which adb                                              # Check location
ls "$ANDROID_HOME/platform-tools/adb"                 # Verify SDK location
export PATH="$ANDROID_HOME/platform-tools:$PATH"      # Add to PATH
```

---

## Java Missing

**Error:** `Java: not found` in `pnpm doctor`
```bash
# Install via Homebrew:
brew install --cask temurin@17

# Or download from: https://adoptium.net/
# Verify:
java --version
```

---

## Simulator Not Found / Won't Open

```bash
xcrun simctl list devices available    # List available simulators
xcrun simctl boot "iPhone 16 Pro"      # Boot specific simulator
open -a Simulator                      # Open Simulator app
```

---

## Metro Bundler Cache Issues

**Symptom:** App shows old code, stale imports, random crashes during dev.
```bash
# From apps/pilot-native:
npx expo start --clear     # Clear Metro cache
# Or:
pnpm clean && pnpm install && pnpm dev:pilot
```

---

## Node Version Mismatch

**Error:** `This package requires node >=24.0.0`
```bash
nvm use                    # Read .nvmrc and switch
node --version             # Verify: should be v24.x.x
nvm install 24             # If v24 not installed
```

---

## pnpm Version Issues (pnpm 11)

**Note:** In pnpm 11, the `pnpm` field in `package.json` is no longer read.
Use `pnpm-workspace.yaml` for `allowBuilds` and `minimumReleaseAgeExclude`.

**Approved builds:** Already configured in `pnpm-workspace.yaml`:
```yaml
allowBuilds:
  sharp: true
  unrs-resolver: true
  hermes-engine: true
  msgpackr-extract: true
```

---

## TypeScript Error After Expo SDK Upgrade

**Symptom:** TS errors on Expo module types after upgrading.
```bash
cd apps/pilot-native
rm -rf .expo/types           # Remove cached Expo types
npx expo install --fix       # Reinstall compatible versions
pnpm typecheck               # Verify
```

---

## expo-router Types Missing

**Error:** `Cannot find module 'expo-router'`
```bash
cd apps/pilot-native
npx expo install expo-router
# Ensure tsconfig.json has:
# "extends": "expo/tsconfig.base"
```

---

## Turbo Cache Stale

**Symptom:** Changes not reflected in `pnpm typecheck` or `pnpm lint` output.
```bash
pnpm exec turbo run typecheck --force   # Bypass Turbo cache
# Or:
rm -rf .turbo && pnpm typecheck
```

---

## Expo Go Shows "Something went wrong"

**Common causes:**
1. TypeScript error in a screen file — run `pnpm typecheck`
2. Missing import — check the error in Metro console
3. Incompatible native module — check if module requires custom dev client

```bash
# Check Metro output for the specific error:
pnpm dev:pilot
# Look at the Expo CLI terminal output for the red error
```

---

## "All files are ignored" ESLint Error

**Cause:** ESLint config does not specify `files` pattern for TypeScript.
**Fix:** Add `files: ["**/*.ts", "**/*.tsx"]` to the ESLint config in the affected package.

---

## pnpm approve-builds Required

**Symptom:** `[ERR_PNPM_IGNORED_BUILDS]` after install.
**Fix:** `pnpm-workspace.yaml` already has `allowBuilds` configured.
If a new package needs it, add to `allowBuilds` in `pnpm-workspace.yaml`:
```yaml
allowBuilds:
  new-native-package: true
```
