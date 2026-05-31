# 01 — Native Mobile Architecture Map

## System Layers

```txt
Experience Layer
├── Navigation
├── Screens
├── Design System
├── Motion
└── Accessibility

Application Layer
├── State Management
├── Feature Modules
├── Form Handling
├── Validation
└── Error Handling

Data Layer
├── API Client
├── Cache
├── Persistence
├── Sync
└── Analytics Events

Platform Layer
├── Permissions
├── Push Notifications
├── Deep Links
├── Native Storage
├── Camera / Location / Sensors
└── In-App Purchases / Billing

Operations Layer
├── Signing
├── CI/CD
├── Store Deployment
├── Crash Monitoring
├── App Performance
└── Release Governance
```

## Recommended Module Boundaries

| Module | Responsibility | Must Not Do |
|---|---|---|
| UI Components | Render visual primitives | Call APIs directly |
| Feature Screens | Compose flows and state | Store secrets |
| API Client | Network transport | Own business decisions |
| Repository | Data orchestration | Render UI |
| Analytics | Event tracking | Capture sensitive payloads |
| Permission Service | Permission flow | Request permissions without context |
| Store Layer | IAP/Billing logic | Bypass platform payment rules |

## Cross-Platform Contract

Every feature should define:

- User story
- Screen states
- API contract
- Analytics events
- Permissions
- Error states
- Accessibility notes
- Store policy implications
