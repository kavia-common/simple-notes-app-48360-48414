# Ocean Notes – Simple Notes Application (Frontend)

A lightweight React single-page app to create, view, edit, and delete notes with Ocean Professional theme.

## Features
- Local persistence with `localStorage`
- Create/Edit via accessible modal (Esc to close)
- Responsive grid with timestamps and actions
- Search by title
- Ocean Professional theme (blue & amber accents, rounded corners, subtle shadows)

## Scripts
- `npm start` – start dev server
- `npm test` – run tests
- `npm run build` – production build

## Environment Variables
The app reads the following if present (non-blocking if missing):
- REACT_APP_API_BASE
- REACT_APP_BACKEND_URL
- REACT_APP_FRONTEND_URL
- REACT_APP_WS_URL
- REACT_APP_NODE_ENV
- REACT_APP_PORT
- REACT_APP_FEATURE_FLAGS
- REACT_APP_EXPERIMENTS_ENABLED
