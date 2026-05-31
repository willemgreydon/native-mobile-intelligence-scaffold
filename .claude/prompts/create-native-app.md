# Prompt: Create Native App

Use this prompt to create a new native app project from the scaffold.

---

## Copy-paste prompt

```
I need to create a new native iOS/Android app project using the Native Mobile Intelligence Scaffold.

App details:
- Name: [e.g. "Acme Tracker"]
- Slug: [e.g. "acme-tracker"]
- Bundle ID (iOS): [e.g. "com.acme.tracker"]
- Android package: [e.g. "com.acme.tracker"]
- Description: [brief description]
- Target platforms: [iOS / Android / Both]
- Expo managed or bare: [managed / bare]

Please:
1. Run `pnpm create:native [slug]` to generate the project
2. Update app.config.ts with the real bundle identifier and app name
3. Create docs/shared/00-project-overview.md with the project description
4. Fill out docs/shared/02-permission-privacy-matrix.md with initial permissions
5. Run `pnpm install` and `pnpm dev` to verify everything works
6. Print the next setup steps for iOS and Android

Follow the rules in CLAUDE.md and use the scaffold's token system for all styling.
```

---

## What this generates

```
my-app/
├── app/
│   ├── _layout.tsx       ← Stack navigation, StatusBar, SafeAreaProvider
│   └── index.tsx         ← Home screen
├── src/
│   └── theme/
│       └── tokens.ts     ← Design tokens (customize colors here)
├── assets/               ← Replace placeholder PNGs with real icons
├── app.config.ts         ← Expo configuration (update bundle ID here)
├── package.json          ← Dependencies (already correct for Expo 56)
├── tsconfig.json
├── babel.config.js
├── metro.config.js
└── README.md
```

---

## Post-generation checklist

- [ ] `app.config.ts` updated with real bundle ID and company name
- [ ] `assets/icon.png` replaced with real 1024×1024 app icon
- [ ] `assets/splash.png` replaced with real splash screen
- [ ] `docs/shared/00-project-overview.md` filled out
- [ ] `pnpm install` succeeds
- [ ] `pnpm dev` opens Expo dev server
- [ ] Expo Go on device can load the app
