# Bushehr University Website

A React + TypeScript + Vite application for the Bushehr University of Medical Sciences website.

## Architecture

The homepage features use RTK Query as their only data-access layer. UI components do not import mock fixtures directly.

```text
src/
├── services/
│   └── api/
│       ├── baseApi.ts
│       ├── endpoints.ts
│       └── homeApi.ts
├── mocks/
│   ├── data/
│   │   ├── hero-slides.mock.ts
│   │   ├── home-news.mock.ts
│   │   └── systems.mock.ts
│   └── server.ts
└── features/
    └── home/
        ├── components/
        ├── hooks/
        ├── pages/
        └── types/
```

- `features`: UI, interaction logic, and TypeScript contracts.
- `services/api`: RTK Query API definitions and centralized endpoint paths.
- `mocks/data`: mock response payloads, kept separate from UI components.
- `mocks/server.ts`: maps the local API paths to mock response payloads.
- `vite.config.js`: development-only middleware that returns mock HTTP responses. The browser still makes normal `fetch` requests to the same paths used by RTK Query.

## Homepage API paths

These are frontend placeholder paths. They are not confirmed backend URLs and must be reconciled with the backend team's API contract.

| Feature | Method | Placeholder path |
| --- | --- | --- |
| Hero slides | GET | `/api/v1/home/hero-slides` |
| Home news and ticker | GET | `/api/v1/home/news` |
| University systems | GET | `/api/v1/home/systems` |

All endpoints currently use the response envelope:

```json
{
  "data": {}
}
```

The `home/news` response contains `tickerMessage` and a `news` object with `featured`, `latest`, and `popular` collections. The systems response contains `tabs` and `systems`. The hero response is an array of slides.

The `url` property for news items and university systems is `null` in mock data because the reference template does not provide their real destination URLs. The UI is already typed to accept the real URL string when the backend provides it.

## Local development

Copy `.env.example` to `.env` if needed.

```env
VITE_API_BASE_URL=
VITE_USE_MOCK_API=true
```

With `VITE_USE_MOCK_API=true` (the default), the Vite development server answers the three API paths with mock payloads.

When the backend is ready:

```env
VITE_API_BASE_URL=https://your-backend-host
VITE_USE_MOCK_API=false
```

Replace the example host and the provisional endpoint paths in `src/services/api/endpoints.ts` with the values confirmed by the backend team. The UI components should not need changes for this switch.

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```
