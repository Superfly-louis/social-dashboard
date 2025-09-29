# Social Media Analytics Dashboard (Databytes Limited)

This project is a React + Node/Express skeleton for a social analytics dashboard. The UI uses placeholder styling and is intentionally modular so you can later apply your Figma design and connect real social media APIs.

## Prerequisites

- Node.js 18+

## Getting Started

Open two terminals.

### 1) Start the backend (Express)

```bash
cd server
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

Endpoints (mock JSON):

- `GET /api/stats`
- `GET /api/engagement`
- `GET /api/audience`
- `GET /api/posts`

### 2) Start the frontend (React)

```bash
cd client
npm install
npm start
```

Frontend runs at `http://localhost:3000`. The main page is `/dashboard`.

## Project Structure

- `server/index.js`: Express app, CORS enabled, mounts `/api` routes
- `server/routes/dashboard.js`: mock endpoints to support widgets, charts, posts table
- `client/src/services/api.js`: helper functions that call `http://localhost:5000/api/...`
- `client/src/pages/Dashboard.js`: dashboard page using hooks to fetch and render data
- `client/src/components/*`: modular UI components (Sidebar, Header, StatCard, Chart, PostsTable)

## Replacing Mock Data with Real APIs

- Add auth and provider SDK clients in the server, and replace handlers in `server/routes/dashboard.js` with calls to Facebook/Instagram/X/LinkedIn APIs.
- Keep client calls the same; just update server responses to the expected shapes.
- Add environment variables for tokens/keys (e.g., `.env`) and never commit secrets.

## Notes

- Styling is minimal and will be replaced after you provide the Figma file.
- Components are functional and use hooks (`useState`, `useEffect`).


