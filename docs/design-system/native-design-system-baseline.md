# Native Design System Baseline

## Token Baseline

```json
{
  "spacing": { "xs": 4, "sm": 8, "md": 16, "lg": 24, "xl": 32, "2xl": 48 },
  "radius": { "sm": 8, "md": 12, "lg": 16, "xl": 24 },
  "touch": { "iosMin": 44, "androidMin": 48 },
  "motion": { "fast": 150, "normal": 250, "slow": 400 },
  "zIndex": { "base": 0, "header": 10, "overlay": 50, "modal": 100, "toast": 200 }
}
```

## UI State Requirements

Every screen must define:

- loading
- empty
- error
- permission denied
- offline
- success
- unauthenticated if relevant

## Native Platform Rules

| Rule | iOS | Android |
|---|---|---|
| Minimum tap target | 44pt | 48dp |
| Top navigation | Navigation bar | Top app bar |
| Primary navigation | Tab bar | Navigation bar / rail |
| Feedback | Haptics / sheets | Ripple / snackbar |
| Text scaling | Dynamic Type | Font scale |
| Back behavior | Swipe/navigation stack | Predictive back / system back |
