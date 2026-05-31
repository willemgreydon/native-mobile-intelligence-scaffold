# Analytics Consent Checklist

**Objective:** Verify that analytics tracking is gated on user consent and complies with App Store and Play Store requirements.

## iOS — App Tracking Transparency (ATT)

- [ ] `NSUserTrackingUsageDescription` string in Info.plist explains tracking purpose
- [ ] ATT permission prompt shown before any IDFA access
- [ ] ATT prompt shown at logical moment (not on first launch unless necessary)
- [ ] Analytics disabled until ATT authorized status received
- [ ] App handles all ATT statuses: authorized, denied, restricted, notDetermined

**Evidence required:** Screenshot of ATT prompt in app

## Android — Consent

- [ ] Consent dialog shown before analytics initialization
- [ ] Consent state persisted in secure storage
- [ ] Analytics events not sent before consent granted
- [ ] User can revoke consent in settings

**Evidence required:** Screenshot of consent dialog

## Analytics SDK Setup

- [ ] Analytics initialized only after consent check
- [ ] No tracking calls before `analytics.init()` completes
- [ ] Event queue does not flush before consent granted
- [ ] Anonymous/session analytics (no user ID) allowed without consent if applicable

## Event Parameter Audit

- [ ] No user email, name, or phone in event parameters
- [ ] No exact location coordinates in event parameters
- [ ] User ID is hashed or is an anonymous session ID
- [ ] Device identifiers not logged directly

**Evidence required:** Review of event parameter schema in docs/analytics/event-taxonomy.md

## Done Criteria

All items checked. No tracking fires before consent granted. Verified in network proxy (e.g., Charles Proxy) that no analytics requests are made before consent.

## Common Failure Modes

- Analytics SDK auto-initializes before consent check
- Firebase `Analytics.setAnalyticsCollectionEnabled(true)` called on app start
- `useEffect` fires analytics event before consent state is loaded
