# .claude/ — Claude Code Operating System

This directory contains the AI-agent memory, prompts, commands, workflows, and memory for the Native Mobile Intelligence Scaffold.

## Structure

```
.claude/
├── README.md                 ← This file
├── project-context.md        ← Project purpose, users, tech assumptions
├── operating-principles.md   ← How Claude should behave here
├── code-style.md             ← TypeScript, naming, file structure
├── native-app-rules.md       ← iOS, Android, Expo, RN-specific rules
├── quality-gates.md          ← What must pass before merging/releasing
├── command-recipes.md        ← Exact commands for every common task
├── troubleshooting.md        ← Known issues and fixes
│
├── prompts/                  ← Copy-paste prompts for common AI tasks
│   ├── create-native-app.md
│   ├── audit-native-app.md
│   ├── fix-build.md
│   ├── generate-screen.md
│   ├── generate-feature.md
│   ├── prepare-ios-release.md
│   ├── prepare-android-release.md
│   ├── app-store-optimization.md
│   ├── accessibility-audit.md
│   ├── performance-audit.md
│   └── security-privacy-audit.md
│
├── commands/                 ← Step-by-step command references
│   ├── bootstrap.md
│   ├── doctor.md
│   ├── validate.md
│   ├── run-pilot.md
│   ├── create-project.md
│   ├── release-ios.md
│   ├── release-android.md
│   └── cleanup.md
│
├── workflows/                ← Multi-step workflow guides
│   ├── new-project.workflow.md
│   ├── feature-development.workflow.md
│   ├── native-release.workflow.md
│   ├── bugfix.workflow.md
│   ├── app-store.workflow.md
│   ├── google-play.workflow.md
│   └── ci-quality.workflow.md
│
└── memory/                   ← Long-term project memory
    ├── architecture-decisions.md
    ├── project-glossary.md
    ├── known-risks.md
    └── future-roadmap.md
```

## How Claude Code uses this directory

Claude Code automatically loads `CLAUDE.md` from the repository root. The `.claude/` directory extends that with deeper context, reusable prompts, and memory.

**Load order:**
1. `CLAUDE.md` — primary rules and architecture
2. `AGENTS.md` — agent roles
3. `.claude/project-context.md` — session context
4. Task-specific files as needed

## How to use prompts

Each file in `.claude/prompts/` contains a ready-to-copy prompt.
Open the file, copy the prompt, paste into Claude.

## How to use commands

Each file in `.claude/commands/` documents exact commands for a specific operation.
Use these as reference when you need to remember the exact flags or sequence.

## How to update memory

When you make a significant architecture decision, document it in:
`.claude/memory/architecture-decisions.md`

When you discover a new risk or known issue, add to:
`.claude/memory/known-risks.md`
