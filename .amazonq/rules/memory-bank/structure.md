# Structure — Shuttle Booking System

## Current Directory Layout

```
shuttle-booking-system/
├── .amazonq/rules/memory-bank/   # Amazon Q memory bank documentation
├── docs/                         # Project documentation
│   ├── api-contract.md
│   ├── business-rules.md
│   ├── components.md
│   ├── database-schema.md
│   ├── folder-structure.md
│   ├── requirements.md
│   ├── road-map.md
│   ├── ui-guidelines.md
│   └── user-flows.md
├── public/                       # Static assets served directly
│   ├── favicon.svg
│   └── icons.svg
├── src/                          # Application source code
│   ├── assets/                   # Images and SVGs
│   ├── App.css
│   ├── App.jsx                   # Root application component
│   ├── index.css                 # Global styles entry
│   └── main.jsx                  # React DOM entry point
├── eslint.config.js
├── index.html                    # Vite HTML entry
├── package.json
└── vite.config.js
```

## Planned Source Structure (per docs/folder-structure.md)

```
src/
├── api/                  # Axios config, endpoints, interceptors
├── assets/               # fonts/, icons/, images/, logos/
├── components/
│   ├── common/           # App-wide reusable UI (Button, Input, Card, Modal…)
│   ├── shuttle/          # Shuttle-domain components
│   └── shared/           # Cross-feature shared components
├── config/               # App configuration constants
├── constants/            # BOOKING_STATUS, SHUTTLE_TYPE, etc.
├── contexts/             # React Context providers
├── data/                 # Static/mock data
├── hooks/                # Custom hooks (useBookings, useShuttles, useAuth…)
├── layout/               # AppLayout, Header, Sidebar, Footer
├── pages/                # Route-level page components
├── routes/               # React Router configuration
├── services/             # API service functions (centralized data layer)
├── store/                # Global state management
├── styles/               # SCSS architecture (see below)
├── types/                # Shared type definitions
├── utils/                # Utility functions (formatDate, calculateAvailability…)
├── App.jsx
└── main.jsx
```

## Component Folder Convention

Every component lives in its own PascalCase folder:

```
src/components/common/Button/
├── Button.jsx      # Component logic and JSX
├── Button.scss     # Co-located BEM styles
└── index.js        # Re-export for clean imports
```

## SCSS Architecture

```
src/styles/
├── _variables.scss   # All CSS custom properties (Design Tokens)
├── _theme.scss       # Dark theme token overrides
├── _typography.scss  # Base heading/body/link styles
├── _mixins.scss      # Breakpoint and layout mixins
├── _functions.scss   # SCSS utility functions
├── _reset.scss       # CSS normalize/reset
├── _utilities.scss   # Utility classes (.sr-only, .truncate)
└── styles.scss       # Root entry — imports all partials
```

## Component Categories

| Category   | Location                      | Examples |
|------------|-------------------------------|---------|
| Layout     | `components/layout/`          | AppLayout, Header, Sidebar, Footer |
| Navigation | `components/common/`          | Breadcrumb, Tabs, Pagination |
| Forms      | `components/common/`          | Button, Input, Select, Checkbox |
| Display    | `components/common/`          | Card, StatusBadge, Avatar, Spinner |
| Feedback   | `components/common/`          | Modal, Toast, Alert, ConfirmationDialog |
| Data       | `components/common/`          | Table, DataGrid, FilterPanel |
| Booking    | `components/booking/`         | BookingCard, BookingConfirmation, CancelBookingDialog |
| Shuttle    | `components/shuttle/`         | ShuttleScheduleCard, SeatAvailabilityBadge |
| Dashboard  | `components/dashboard/`       | StatisticsCard, TodaysShuttle, QuickActions |

## Architectural Patterns

- Feature-based organization — domain components grouped by feature, not type
- Separation of concerns — UI components hold no business logic or API calls
- Centralized service layer — all API calls go through `services/`, not components
- Custom hooks — data fetching and state logic extracted into `hooks/`
- Context API — shared application state (auth, theme) via React Context
- Design Token architecture — all visual values as CSS custom properties in `_variables.scss`
- BEM methodology — all CSS class names follow Block__Element--Modifier convention
- Co-located styles — each component's SCSS file lives in the same folder as the component
