# Portfolio Frontend

React + TypeScript + Vite frontend for the Tushar Hedau portfolio.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run lint` — Run Oxlint
- `npm run preview` — Preview production build

## Environment

Copy `.env.example` to `.env` and configure:

```
VITE_API_BASE_URL=http://localhost:8080/api
VITE_SITE_URL=http://localhost:5173
```

## Build

```bash
npm install
npm run build
```

Output goes to `dist/`.

## Docker

```bash
docker build -t portfolio-frontend .
```

Multi-stage build: Node 20 builder → Nginx Alpine runtime.
