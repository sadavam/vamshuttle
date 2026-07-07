# Tech — Shuttle Booking System

## Current Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| UI Framework | React | ^19.2.7 | Component-based UI |
| Build Tool | Vite | ^8.1.1 | Dev server and production bundler |
| Language | JavaScript (JSX) | ES Modules | Application code |
| Styling | SCSS | — | Structured stylesheet authoring |
| Design Tokens | CSS Custom Properties | — | Centralized design values |
| Icons | Lucide React | planned | Consistent stroke-based icon set |
| Routing | React Router | planned | Client-side navigation |
| HTTP Client | Axios | planned | API communication |
| Mock API | JSON Server | planned | REST API simulation during development |

## Planned Additions

| Layer | Technology | Purpose |
|-------|-----------|---------|
| State Management | React Context API | Auth, theme, global state |
| Form Handling | Controlled components + custom hooks | Validation and submission |
| Future Backend | Node.js / Express / Firebase / Supabase | Production API |
| Mobile | React Native | Cross-platform mobile port |

## Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @vitejs/plugin-react | ^6.0.3 | Vite React plugin (uses Oxc) |
| eslint | ^10.6.0 | Linting |
| eslint-plugin-react-hooks | ^7.1.1 | Hooks linting rules |
| eslint-plugin-react-refresh | ^0.5.3 | HMR safety linting |
| @eslint/js | ^10.0.1 | ESLint JS config |
| globals | ^17.7.0 | Browser globals for ESLint |
| @types/react | ^19.2.17 | React type definitions |
| @types/react-dom | ^19.2.3 | ReactDOM type definitions |

## Development Commands

```bash
npm run dev        # Start Vite dev server with HMR
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

## Project Configuration

- `vite.config.js` — Vite configuration with @vitejs/plugin-react
- `eslint.config.js` — Flat ESLint config with react-hooks and react-refresh plugins
- `index.html` — Vite HTML entry point, mounts `#root`
- `package.json` — `"type": "module"` (ES Modules throughout)

## Typography

- Primary font: Inter (sans-serif)
- Monospace font: JetBrains Mono / Fira Code
- Font sizes: 0.75rem (xs) → 2.25rem (4xl) via CSS tokens

## Responsive Breakpoints

| Name | Width |
|------|-------|
| Mobile | < 640px |
| Tablet | 640px – 1023px |
| Desktop | 1024px – 1279px |
| Wide | ≥ 1280px |

## Future Stack (Production Phase)

- Backend: Node.js + Express or Firebase/Supabase
- Database: PostgreSQL / MySQL
- Auth: Azure AD / Okta (SSO) or Firebase Auth
- Mobile: React Native (shared business logic, hooks, utils, constants, design tokens)
