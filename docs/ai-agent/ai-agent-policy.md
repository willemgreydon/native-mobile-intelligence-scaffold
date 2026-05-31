# AI Agent Policy for Native App Projects

## Default Rule

External agents may assist, but they must not receive uncontrolled access to secrets, signing material, customer data, proprietary credentials, or production systems.

## Green Zone

Allowed:

- UI scaffolding
- Documentation
- Accessibility labels
- Refactoring small components
- Unit test generation
- Explaining build errors
- Generating mock data

## Yellow Zone

Human review required:

- API layer changes
- Auth flow changes
- Payment or subscription changes
- Analytics events
- Permission prompts
- Privacy text
- Store metadata

## Red Zone

Not allowed:

- Signing certificates
- Provisioning profiles
- Android keystores
- API secrets
- Production tokens
- Customer data
- Legal claims without review
- Direct release submission

## Agent Workflow

```txt
Human defines task
→ Agent proposes diff
→ Human reviews changed files
→ Tests run
→ Security/privacy check
→ Commit
```
