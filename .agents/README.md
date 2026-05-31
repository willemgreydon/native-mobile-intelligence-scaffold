# .agents/ — Agent Role System

This directory defines the role files for the Native Mobile Intelligence Scaffold's agent system.

## How to use agent files

Each `.md` file in this directory defines a specialist role. When asking Claude for help with a specific domain, reference the relevant agent file to get role-appropriate behavior.

**Example:**
```
Read .agents/ios-engineer.md and act as the iOS Engineer.
I need to configure code signing for an App Store release.
```

## Role map

| Task | Agent file |
|---|---|
| Architecture, workspace, dependencies | `architect.md` |
| Xcode, signing, App Store, iOS builds | `ios-engineer.md` |
| Gradle, Play Store, Android builds | `android-engineer.md` |
| Expo screens, components, navigation | `react-native-engineer.md` |
| Design tokens, component system, UX | `ux-ui-engineer.md` |
| VoiceOver, TalkBack, WCAG | `accessibility-specialist.md` |
| Profiling, FlatList, main thread | `performance-engineer.md` |
| Permissions, consent, HTTPS, secrets | `security-privacy-specialist.md` |
| TestFlight, Play rollout, release ops | `release-manager.md` |
| Validation, testing, quality gates | `qa-engineer.md` |
| Docs, checklists, blueprints | `documentation-engineer.md` |
| Multi-agent coordination | `prompt-orchestrator.md` |

## Agent collaboration

See `AGENTS.md` at the repository root for the full collaboration map, handoff protocol, and definition of done.
