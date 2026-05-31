# Blueprint: Observability

Observability reference — crash monitoring, analytics, performance.

## Crash monitoring
- Integrate Crashlytics or Sentry before first release
- Verify active in release build (not just debug)
- Set crash-free sessions alert at <99.5%

## Analytics
- Baseline events firing: app_opened, screen_viewed
- All events gated on consent
- No PII in parameters

## Performance monitoring
- Cold start tracked
- ANR rate monitored (Android vitals)

## Reference
See: checklists/crash-reporting-checklist.md
See: docs/analytics/event-taxonomy.md
