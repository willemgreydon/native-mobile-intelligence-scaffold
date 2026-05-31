# Native App Analytics Event Taxonomy

## Event Naming Rules

Use lowercase snake_case:

```txt
object_action
screen_viewed
form_submitted
purchase_completed
permission_denied
```

## Required Event Properties

```json
{
  "event_name": "screen_viewed",
  "platform": "ios",
  "app_version": "1.0.0",
  "build_number": "1",
  "screen": "home",
  "locale": "de_AT",
  "timestamp": "2026-01-01T12:00:00Z"
}
```

## Minimum Events

| Category | Event |
|---|---|
| Lifecycle | app_opened |
| Lifecycle | app_backgrounded |
| Lifecycle | app_crashed |
| Onboarding | onboarding_started |
| Onboarding | onboarding_completed |
| Auth | login_started |
| Auth | login_succeeded |
| Auth | login_failed |
| Product | screen_viewed |
| Product | primary_action_tapped |
| Quality | api_error |
| Quality | offline_state_viewed |
| Permission | permission_prompt_viewed |
| Permission | permission_allowed |
| Permission | permission_denied |
