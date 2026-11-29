---
name: svc-payments
kind: service
owner: platform
summary: Payment authorisation API (authorize an amount)
compose_service: svc-payments
port: 8080
depends_on: []
docs: [AGENTS.md, docs/api.md]
test: ./scripts/test.sh svc-payments
---
Stateless. Public API: docs/api.md. Events: none in v1.
