# Prompt: Audit Native App

Use this prompt to audit an existing native app against scaffold standards.

---

## Copy-paste prompt

```
Please audit this native React Native / Expo app for quality, standards compliance, and production readiness.

Audit scope:
- [ ] TypeScript strict compliance
- [ ] Accessibility (VoiceOver/TalkBack readiness)
- [ ] Performance (StyleSheet, list rendering, main thread)
- [ ] Privacy & permissions (permission strings, consent, no PII in analytics)
- [ ] Security (no secrets in code, HTTPS, secure storage)
- [ ] Design token usage (no hardcoded colors/spacing)
- [ ] Safe area usage (no hardcoded insets)
- [ ] Release readiness (bundle ID, icons, privacy manifest)

For each area, report:
1. Issues found (with file:line references)
2. Severity: Critical / Warning / Suggestion
3. Exact fix with code example
4. Relevant checklist to complete

Reference standards:
- CLAUDE.md §14 (Accessibility)
- CLAUDE.md §15 (Performance)
- CLAUDE.md §16 (Privacy/Security)
- checklists/accessibility-checklist.md
- checklists/privacy-security-checklist.md
```

---

## Audit report format

For each finding, structure the output as:

```markdown
## [CRITICAL/WARNING/SUGGESTION] Short title

**File:** `apps/pilot-native/app/home.tsx:42`
**Issue:** Description of the problem
**Impact:** What goes wrong if not fixed
**Fix:**
```tsx
// Before
<Pressable onPress={handlePress}>

// After
<Pressable
  onPress={handlePress}
  accessibilityRole="button"
  accessibilityLabel="Open settings"
>
```
**Checklist:** `checklists/accessibility-checklist.md` → "Every Pressable has accessibilityLabel"
```
