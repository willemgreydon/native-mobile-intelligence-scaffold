# 02 — Permission & Privacy Matrix

Use this before implementation. Every permission must have a visible user benefit.

| Feature | Data / Permission | iOS Requirement | Android Requirement | Store Disclosure | User Benefit | Owner | Status |
|---|---|---|---|---|---|---|---|
| Login | Email | App Privacy | Data Safety | Yes | Account access | TBD | Open |
| Analytics | Usage events | App Privacy | Data Safety | Yes | Product improvement | TBD | Open |
| Camera Upload | Camera | NSCameraUsageDescription | CAMERA | Yes | Capture content | TBD | Open |
| Photo Picker | Photos | NSPhotoLibraryUsageDescription | Photo picker / media permission | Yes | Select images | TBD | Open |
| Location | GPS | NSLocationWhenInUseUsageDescription | ACCESS_FINE_LOCATION | Yes | Nearby results | TBD | Open |
| Push | Notifications | APNs permission | POST_NOTIFICATIONS | Maybe | Alerts/reminders | TBD | Open |
| Payments | Purchase data | IAP disclosure | Play Billing disclosure | Yes | Paid access | TBD | Open |

## Permission Copy Rules

Good permission copy:

- names the feature
- explains the benefit
- avoids legal jargon
- avoids manipulation
- appears contextually before the system prompt when needed

## Permission Decision Template

```txt
Feature:
Permission:
Why needed:
User-facing benefit:
Alternative if denied:
Store disclosure required:
Analytics event:
QA cases:
```
