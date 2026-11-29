# svc-payments — agent guide
Payment authorisation API. Stateless; called by svc-orders.
- Docs: [docs/api.md](docs/api.md). The index entry is [REPOSITORY.md](REPOSITORY.md).
- Runs in the ai-os Compose stack as service `svc-payments` on port 8080 (no published ports). Config comes from `~/ai-os/env/svc-payments.env`.
- Node 22, no build step. Pure logic lives in small modules under `src/` with unit tests in `test/` (`node --test`).
- Unit tests: `./scripts/test.sh svc-payments` from ~/ai-os (the Dockerfile's `test` stage). Never run node or npm on the host.
- Keep `GET /health` healthy: Compose and QA wait on it.
- Changes must stay backward-compatible (or behind a flag): repos merge one at a time, in specs/repos.yaml order.
