# ARCHITECTURE.md

## Overview
This project is a full-stack web application consisting of:  
- **Frontend**: React SPA (Vite in dev, [`serve`](https://www.npmjs.com/package/serve) in prod).  
- **Backend**: Fastify API server with database access and mail integration.  
- **Database**: PostgreSQL instance for app persistence.  
- **Secrets Management**: [Infisical](https://infisical.com/) stack (backend + Postgres + Redis).  
- **Proxy**: [Caddy](https://caddyserver.com/) reverse proxy, handling TLS and routing by domain.  
- **Mail**: [Mailpit](https://github.com/axllent/mailpit) for local email testing.  
- **Infrastructure**: Docker Compose + override files (for dev hot reload, debugging, etc.).

---

## Services

### Frontend (React + Vite / Serve)
- Location: `./containers/frontend`  
- In **dev**: runs on port `3000` (Vite with hot reload).  
- In **prod**: bundled and served by [`serve`].  
- Routed through Caddy at `https://videostore.localhost`.

### Backend (Fastify)
- Location: `./containers/backend`  
- Dev target with hot reload + Node inspector (port `9229`).  
- Exposed on port `3333`.  
- Routed through Caddy at `https://api.videostore.localhost`.  
- Depends on:  
  - **Postgres** (main app DB).  
  - **Mailpit** (SMTP dev server).  
  - **Infisical** (for secrets).

### Database (Postgres)
- Location: `./containers/database`  
- Persistent volume: `./volumes/backend/database/data`.  
- Credentials injected as Docker secrets.

### Proxy (Caddy)
- Location: `./containers/proxy`  
- Config: `Caddyfile` mounted at `/etc/caddy/Caddyfile`.  
- Handles domain routing + TLS with `tls internal`.  
- Routes:  
  - `videostore.localhost` → frontend  
  - `api.videostore.localhost` → backend  
  - `mail.videostore.localhost` → Mailpit UI  
  - `secrets.videostore.localhost` → Infisical dashboard

### Infisical
- **Backend**: central secret manager (port `8080`).  
- **Database**: Postgres for Infisical data.  
- **Cache**: Redis instance for Infisical.  
- Accessible via Caddy at `https://secrets.videostore.localhost`.

### Mailpit
- Dev SMTP server.  
- Web UI at `http://mail.videostore.localhost`.  
- SMTP on port `1025`.  
- Used by backend for email workflows.

---

## Development
Start full stack (with hot reload + debug):

docker compose up --build -d

Key endpoints:  
- Frontend (dev): http://localhost:3000  
- Frontend (via proxy): https://videostore.localhost  
- Backend (direct): http://localhost:3333  
- Backend (via proxy): https://api.videostore.localhost  
- Database: localhost:5432  
- Mailpit: https://mail.videostore.localhost  
- Infisical: https://secrets.videostore.localhost  
- Node Inspector: localhost:9229

---

## Deployment

> Work in progress. Not yet finished. 🏗️

- In prod:  
  - Frontend bundled + served by `serve`.  
  - Backend runs in `production` target.  
  - Caddy handles TLS and domain routing.  
  - Infisical injects secrets into backend and database.  

---

## Design Decisions
- **Caddy**: chosen for auto-TLS and domain-based routing simplicity.  
- **Infisical**: prevents leaking secrets into `.env` or Compose.  
- **Mailpit**: safe dev-only mail solution.  
- **Compose override**: separates clean prod config from dev setup (hot reload, debugging).  

---

## High-Level Flow (Mermaid Diagram)
flowchart TD
    Browser["Browser (user)"]

    subgraph Caddy["Caddy Proxy (tls internal)"]
        direction TB
        FRoute["videostore.localhost → frontend:3000"]
        BRoute["api.videostore.localhost → backend:3333"]
        MRoute["mail.videostore.localhost → mail:8025"]
        SRoute["secrets.videostore.localhost → backend-infisical:8080"]
    end

    subgraph Frontend["Frontend (React)"]
        FE["Vite (dev) / serve (prod)"]
    end

    subgraph Backend["Backend (Fastify)"]
        BE["REST API (port 3333)"]
        DB[(PostgreSQL)]
        Mail[(Mailpit)]
        Secrets["Infisical"]
    end

    subgraph Infisical["Infisical Stack"]
        IBE["Infisical Backend"]
        IDB[(Infisical Postgres)]
        IRedis[(Infisical Redis)]
    end

    Browser --> Caddy
    Caddy --> FRoute --> FE
    Caddy --> BRoute --> BE
    Caddy --> MRoute --> Mail
    Caddy --> SRoute --> IBE

    BE --> DB
    BE --> Mail
    BE --> IBE
    IBE --> IDB
    IBE --> IRedis
