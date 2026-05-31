# Blueprint: Analytics

Analytics and observability reference.

## Event naming
Format: {domain}_{object}_{action}
Example: auth_user_login, product_item_viewed

## Required baseline events
- app_opened, screen_viewed, app_backgrounded, error_caught

## Consent
- iOS: ATT framework (request before any tracking)
- Android: Consent gate before analytics init

## Reference
See: docs/analytics/event-taxonomy.md
See: checklists/analytics-consent-checklist.md
