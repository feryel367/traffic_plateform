# TrafficOS

A smart city platform for real-time traffic monitoring, incident management, and automated alerting — built with NestJS microservices, GraphQL Federation, and a Next.js dashboard.

---

## What it does

- **Monitors traffic** across defined urban zones with live density and congestion levels.
- **Tracks vehicles** and logs GPS positions.
- **Manages incidents** (accidents, congestion spikes) and automatically triggers notification workflows via n8n.
- **Role-based access** — Admins manage zones and resolve incidents; Operators report and track activity.

---

## How to run

**Requirements:** Docker Desktop, Git.

```bash
git clone <repository-url>
cd smart-traffic-platform
cp .env.example .env
docker compose up --build
```

First boot takes 3–5 minutes while images download.

---

## Service URLs

| Service       | URL                            |
|---------------|--------------------------------|
| Dashboard     | http://localhost:3000          |
| GraphQL API   | http://localhost:4000/graphql  |
| n8n Workflows | http://localhost:5678          |

n8n default login: `admin` / `admin123`

---

## Key environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign auth tokens |
| `N8N_WEBHOOK_URL` | Webhook n8n listens on for incident events |
| `NEXT_PUBLIC_GATEWAY_URL` | GraphQL gateway URL used by the frontend |

Copy `.env.example` to `.env` and fill in values before starting.

---

## Architecture in one paragraph

Five NestJS services (Auth, Vehicle, Traffic, Incident, Notification) each own their own PostgreSQL schema and expose a GraphQL subgraph. An Apollo Federation Gateway merges all subgraphs into a single API. When an incident is reported, the Incident service fires a webhook to n8n, which stores a notification and can send email or Discord alerts — all without blocking the original request.

---

## Quick API examples

**Login:**
```graphql
mutation {
  login(input: { email: "user@example.com", password: "secret" }) {
    accessToken
  }
}
```

**Report an incident** *(requires `Authorization: Bearer <token>`)*:
```graphql
mutation {
  createIncident(input: { type: ACCIDENT, description: "Collision on main avenue", zoneId: "<id>" }) {
    id status createdAt
  }
}
```

---

## Project layout

```
smart-traffic-platform/
├── backend/
│   ├── gateway/              # Apollo Federation gateway (port 4000)
│   ├── auth-service/         # JWT auth + Argon2 hashing (port 3001)
│   ├── vehicle-service/      # Vehicle registry + GPS (port 3002)
│   ├── traffic-service/      # Zones + congestion levels (port 3003)
│   ├── incident-service/     # Incident reporting + n8n trigger (port 3004)
│   └── notification-service/ # Notification storage + webhook receiver (port 3005)
├── frontend/                 # Next.js 14 dashboard (port 3000)
├── n8n/                      # Importable workflow JSON
└── docker-compose.yml
```
