# Prompt: Accessibility Audit

Use this prompt to audit a screen or component for accessibility compliance.

---

## Copy-paste prompt

```
Perform a comprehensive accessibility audit on this native app screen/component.

Target: [screen file path or component name]
Platform priority: [iOS / Android / Both]

Audit against:
1. WCAG 2.2 AA criteria (adapted for native mobile)
2. iOS Human Interface Guidelines — Accessibility
3. Android Accessibility Guidelines

Check specifically:
- [ ] All interactive elements have accessibilityLabel
- [ ] All interactive elements have correct accessibilityRole
- [ ] Headings have accessibilityRole="header"
- [ ] Images have accessibilityLabel or accessible={false}
- [ ] Touch targets are ≥44×44pt (iOS) / ≥48×48dp (Android)
- [ ] Color contrast ratio ≥4.5:1 for body text
- [ ] Focus order follows reading order
- [ ] Dynamic Type (iOS) / font scale (Android) doesn't break layout
- [ ] No information conveyed by color alone

For each issue:
- File and line number
- Current code
- Fixed code
- Severity: Critical (blocks assistive tech) / Warning / Suggestion

Run checklists/accessibility-checklist.md for the full list.
```

---

## Manual VoiceOver test steps (iOS)

```
1. Settings → Accessibility → VoiceOver → On
2. Navigate to the screen
3. Swipe right to move through elements — every element must be announced
4. Double-tap on interactive elements — must activate
5. Check: no element skipped, no trap, no confusing announcement
6. VoiceOver → Off (triple-click Home or Side button)
```

## Manual TalkBack test steps (Android)

```
1. Settings → Accessibility → TalkBack → On
2. Navigate to the screen
3. Swipe right to cycle through elements — every element announced
4. Double-tap to activate — must work
5. Check: no elements skipped, logical focus order
6. TalkBack → Off
```
