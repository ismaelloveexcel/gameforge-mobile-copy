# Agent Pipeline Backend

This backend powers the automated agent workflow for market research, idea filtering, game planning, QA, and marketing.

## Features
- Sequential agent pipeline orchestrated by Grok, including a supervisor checkpoint.
- In-memory run tracking for quick iteration.
- Simple REST API for running and inspecting pipeline runs.

## Environment Variables
- `GROK_API_KEY`: Grok API token.
- `GROK_BASE_URL`: Optional override (defaults to `https://api.x.ai/v1`).
- `BACKEND_PORT`: Port for the backend server (default `4000`).

## Quick Start
```bash
npm run backend:start
```

## API Endpoints
- `GET /health`
- `GET /agents`
- `POST /pipeline/run`
- `POST /pipeline/run/:id/resume`
- `GET /pipeline/runs`
- `GET /pipeline/run/:id`

## Example Run
```bash
curl -X POST http://localhost:4000/pipeline/run \
  -H 'Content-Type: application/json' \
  -d '{"input":{"focus":"casual puzzle games","audience":"busy adults"}}'
```

## Approval Flow (Optional)
If you want a supervisor checkpoint before prototyping, send `requireApproval` or set `pauseAfter`:
```bash
curl -X POST http://localhost:4000/pipeline/run \
  -H 'Content-Type: application/json' \
  -d '{"input":{"focus":"casual puzzle games","requireApproval":true}}'
```

To resume after review:
```bash
curl -X POST http://localhost:4000/pipeline/run/<RUN_ID>/resume \
  -H 'Content-Type: application/json' \
  -d '{"approvals":{"supervisor":"approved"}}'
```
