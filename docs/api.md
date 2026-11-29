# svc-payments API
- `GET /health` → `{"status":"ok"}`
- `POST /authorize` `{"amount_cents": 10000}` → `{"authorized": true}` or `{"authorized": false, "reason": "..."}`
