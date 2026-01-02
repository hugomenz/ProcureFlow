# ProcureFlow – Material Control MVP

ProcureFlow is a proof‑of‑concept application designed to help engineering teams
that build custom machinery maintain control over their bills of materials,
purchase orders and deliveries. The goal is to prevent the classic pain of
forgetting a long lead‑time component and to provide a single source of truth
for project materials.

This repository contains an **Nx** workspace with two Angular applications and a
mock backend powered by **json‑server**:

* **apps/procureflow** – the main application used by the engineering and
  purchasing teams. It features a toolbar, responsive side navigation, dark and
  light themes, and simple pages for a dashboard and projects list. It uses
  Angular Material components throughout.
* **apps/landing‑page** – a simple marketing website for the product with a
  hero section, feature cards and a call to action. It shares the same
  theming logic as the main app and also uses Angular Material.
* **server/db.json** – a small in‑memory database that json‑server uses to
  emulate a backend. It includes sample projects, BOM items, purchase orders
  and receipts.

## Running locally

This project is a minimal scaffold intended to be extended rather than a
production system. To run it locally you will need to install the
dependencies and have Nx installed globally or use `npx` commands:

```bash
# install dependencies (Angular, Nx and json-server)
npm install

# start the JSON backend on port 3000
npm run server

# in another terminal start the main application
npm run start:procureflow

# or start the landing page
npm run start:landing
```

The backend will watch `server/db.json` for changes. Feel free to adjust the
sample data to reflect your own projects and BOM lines.

## Extending the MVP

This skeleton intentionally focuses on the core structure, theming and
navigation. To turn this into a full product you could:

* Replace the hard‑coded projects array in `ProjectsComponent` with an HTTP
  service that talks to the `json-server` API (e.g. via Angular's HttpClient).
* Implement pages to view and edit bills of materials, purchase orders and
  receipts. Use Angular Material tables and forms with validation.
* Add a service to compute alerts based on lead times and due dates. Display
  these alerts on the dashboard.
* Integrate authentication and permissions so that only authorised users can
  modify data.
* Deploy the frontend and backend using a real database and node server. The
  Nx workspace makes it easy to add libraries, share code and scale up.

By providing a clear vision, a dual dark/light theme and a professional
marketing page, ProcureFlow gives you a strong foundation to build a product
that companies will pay for.