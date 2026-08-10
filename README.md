# CommitHub — Frontend

A developer matchmaking app. You browse a feed of other devs, send a connection
request, and once both sides accept you get a real-time chat with online presence.
This repo is the React client. The API and websocket server live in
[CommitHub Backend](https://github.com/Vikneshh/commithub-backend).

## Features

- **Feed** — paginated list of devs you haven't interacted with yet, click interested / ignore.
- **Connection requests** — send, receive, accept or reject; the other person gets an email.
- **Real-time chat** — Socket.IO private rooms, only between accepted connections.
- **Online presence** — a live dot on your connections, driven by socket events, multi-tab aware.
- **Profile** — edit your details, skills, photo and about; change your password.
- **Premium membership** — Silver / Gold tiers bought through Razorpay Checkout, with a badge on your card.
- **Light / dark theme** — DaisyUI themes, remembered in `localStorage` and defaulting to your OS preference.
- **Auth-aware routing** — session is restored from the cookie on load; a `401` anywhere logs you out and bounces you to `/login`.

## Tech stack

| Purpose | Choice |
| --- | --- |
| UI | React 19 + Vite 8 |
| Routing | React Router 7 (lazy-loaded routes) |
| State | Redux Toolkit + React Redux |
| Styling | Tailwind CSS 4 + DaisyUI 5 |
| HTTP | Axios (`withCredentials`, global 401 interceptor) |
| Real-time | socket.io-client |
| Payments | Razorpay Checkout (script loaded on demand) |

## Getting started

Requires Node.js 20+ (CI builds on 22) and a running backend on port `7777`.

```bash
git clone <this-repo>
cd commithub-frontend
npm install
npm run dev
```

The dev server comes up on <http://localhost:5173> — which is also the origin the
backend whitelists for CORS and sockets, so use that exact port.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built bundle locally |
| `npm run lint` | ESLint over the whole project |

### API base URL

There is no `.env`. The base URL is decided at runtime in
[src/utils/constants.js](src/utils/constants.js):

- on `localhost` → `http://localhost:7777`
- anywhere else → `/api`, expecting a reverse proxy in front of the backend
  (sockets then connect to `/` with `path: "/api/socket.io"`)

## Project structure

```
src/
├── App.jsx                 route tree, Redux + Socket providers
├── main.jsx                entry, installs the axios interceptors
├── components/
│   ├── Body.jsx            shell: navbar, footer, auth gate
│   ├── Feed.jsx            the dev feed
│   ├── UserCard.jsx        one dev, with request actions
│   ├── Connections.jsx     accepted connections + online dots
│   ├── Requests.jsx        incoming requests
│   ├── Chat.jsx            real-time conversation
│   ├── Profile.jsx / EditProfile.jsx
│   ├── Premium.jsx         membership plans + Razorpay flow
│   └── …                   Login, Navbar, Footer, policies, empty/error states
└── utils/
    ├── appStore.js         Redux store
    ├── userSlice.js feedSlice.js connectionsSlice.js requestsSlice.js onlineUsersSlice.js
    ├── socket.js SocketProvider.jsx socketContext.js
    ├── setupInterceptors.js   global 401 → logout
    ├── useTheme.js         light/dark toggle
    ├── premium.js          tier metadata
    ├── loadRazorpay.js     lazy checkout script loader
    └── getErrorMessage.js
```

## Deployment

`npm run build` emits a static `dist/`, so any static host works. Two things the
host has to do:

1. Proxy `/api` to the backend, websocket upgrades included.
2. Serve `index.html` for unknown paths — it's a SPA, so deep links like
   `/chat/:id` would otherwise 404.

CI ([React CI .yml](.https://github.com/Vikneshh/commithub-frontend/actions/workflows/react-ci.yml)) runs a build
on every push to `master`.
