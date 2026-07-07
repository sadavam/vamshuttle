# Guidelines — Shuttle Booking System

## Code Quality Standards

### ESLint Configuration
- Flat config format (`eslint.config.js`) using `defineConfig` from `eslint/config`
- Applies to all `**/*.{js,jsx}` files
- Extends: `js.configs.recommended`, `reactHooks.configs.flat.recommended`, `reactRefresh.configs.vite`
- Browser globals enabled via `globals.browser`
- JSX parsing enabled via `parserOptions.ecmaFeatures.jsx`
- `dist/` is excluded via `globalIgnores`

### Module System
- ES Modules throughout (`"type": "module"` in package.json)
- All imports use `import`/`export` — no CommonJS `require()`

### File Naming
| Item | Convention | Example |
|------|-----------|---------|
| React components | PascalCase.jsx | `BookingCard.jsx`, `Button.jsx` |
| Component folders | PascalCase | `BookingCard/`, `Button/` |
| SCSS files | PascalCase.scss | `BookingCard.scss` |
| Barrel exports | lowercase | `index.js` |
| Hooks | camelCase, `use` prefix | `useBookings.js` |
| Utilities | camelCase | `formatDate.js` |
| Constants | UPPER_SNAKE_CASE values, camelCase files | `bookingStatus.js` → `BOOKING_STATUS` |

## Component Patterns

### Component Structure
```jsx
// 1. CSS import (co-located)
import './Button.scss'

// 2. Named function declaration (not arrow function assigned to const)
function Button({ label, variant = 'primary', size = 'md', disabled = false, loading = false, onClick }) {
  return (
    <button
      className={`button button--${variant} button--${size}${loading ? ' button--loading' : ''}${disabled ? ' button--disabled' : ''}`}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

// 3. Default export at bottom
export default Button
```

### Entry Point Pattern
```jsx
// index.js barrel export
export { default } from './Button'
```

### App Root Pattern (from main.jsx)
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- Always wrap in `StrictMode`
- Use `createRoot` (React 18+ API)
- Global CSS imported in `main.jsx`, component CSS co-located

### Fragment Usage
- Use `<>...</>` shorthand fragments (not `<React.Fragment>`) for multi-element returns

## Styling Rules

### Design Tokens — Mandatory
All visual values MUST use CSS custom properties. Hardcoded values are forbidden.

```scss
// ✅ Correct
color: var(--color-primary);
padding: var(--space-4);
border-radius: var(--radius-md);
box-shadow: var(--shadow-card);

// ❌ Forbidden
color: #1D6AE5;
padding: 16px;
```

### BEM Naming — Mandatory
```scss
// Block
.booking-card { }

// Element
.booking-card__header { }
.booking-card__title { }
.booking-card__status { }

// Modifier
.booking-card--confirmed { }
.booking-card--cancelled { }
.booking-card--interactive { }
```

### No Inline Styles
`style={{ color: 'red' }}` is forbidden. Exception: dynamic values only (e.g., progress bar width as a percentage).

### No `!important`
Resolve specificity issues by restructuring selectors, never with `!important`.

### SCSS Nesting Depth
Maximum 3 levels of nesting. Use BEM modifiers instead of deep descendant selectors.

### Relative Units
- Font sizes and spacing: `rem`
- Layout widths: `%` or `fr`

## Accessibility Rules

- Use semantic HTML: `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>`
- Never use `<div>` as a button
- All interactive elements without visible text must have `aria-label`
- Form inputs must be associated with labels via `htmlFor`/`id`
- Loading states: set `aria-busy="true"` on the element
- Dynamic content (toasts, status updates): use `aria-live` regions
- Form errors: use `role="alert"` for immediate screen reader announcement
- Minimum touch target: 44×44px on mobile
- Focus ring must always be visible — never remove without a replacement using `--shadow-focus`
- Target: WCAG 2.2 Level AA

## Component Design Rules

| Rule | Requirement |
|------|------------|
| Single Responsibility | Each component does exactly one thing |
| No Business Logic | Reusable components never call APIs or validate business rules |
| No Inline Styles | All styles in co-located SCSS files |
| No Hardcoded Colors | Always use `var(--color-*)` tokens |
| Stateless Where Possible | State lives in hooks, context, or parent components |
| Configurable via Props | All variants, sizes, and states controlled through props |
| Responsive | Use relative units and responsive tokens |

## State and Data Patterns

- API calls belong in `services/` — never directly in components
- Data fetching logic belongs in custom hooks in `hooks/`
- Shared application state (auth, theme) via React Context in `contexts/`
- Avoid prop drilling beyond 2 levels — use Context or hooks
- Use `useCallback` for stable function references passed to memoized children
- Use `React.memo` for list items rendered in large collections

## Performance Guidelines

- Lazy load large page components with `React.lazy` + `Suspense`
- Use `SkeletonLoader` instead of spinners for content-heavy pages
- Each route is a separate chunk (Vite handles with dynamic imports)
- Presentational components must be pure — same props → same output

## Icon Usage

### Setup
- Google Material Icons loaded via CDN in `index.html` (3 variants: filled, outlined, round)
- Icon names centralised in `src/assets/icons/icons.js` as `ICONS` constants
- Reusable `Icon` component at `src/components/common/Icon/`

### Import Pattern
```jsx
import Icon from '../components/common/Icon'
import { ICONS } from '../assets/icons/icons'
```

### Props
| Prop | Type | Default | Values |
|------|------|---------|--------|
| `name` | string | required | any `ICONS.*` constant or raw Material icon name |
| `variant` | string | `outlined` | `filled` \| `outlined` \| `round` |
| `size` | string | `md` | `sm` \| `md` \| `lg` \| `xl` |
| `color` | string | inherits | `primary` \| `secondary` \| `success` \| `warning` \| `danger` \| `info` \| `inverse` \| `disabled` |
| `label` | string | — | provide for meaningful icons; omit for decorative icons |

### Accessibility Rule
- Decorative icon (inside a labelled button/text) — omit `label`, renders `aria-hidden="true"`
- Meaningful icon (standalone, conveys information) — always provide `label`, renders `role="img"`

### Usage Examples
```jsx
// Decorative — inside a button that already has a label
<button aria-label="Go to dashboard">
  <Icon name={ICONS.DASHBOARD} size="md" />
</button>

// With color variant
<Icon name={ICONS.CHECK_CIRCLE} color="success" size="lg" />
<Icon name={ICONS.WARNING} color="warning" />
<Icon name={ICONS.ERROR} color="danger" />

// Filled variant
<Icon name={ICONS.NOTIFICATIONS} variant="filled" color="primary" />

// Meaningful standalone icon
<Icon name={ICONS.ONBOARD} label="Onboarded" color="success" />

// Inside Button component
<Button label="Reserve Seat" icon={<Icon name={ICONS.EVENT_SEAT} />} />
```

### BEM Classes
| Class | Description |
|-------|-------------|
| `sb-icon` | base class |
| `sb-icon--sm/md/lg/xl` | size modifier |
| `sb-icon--primary/secondary/success/warning/danger/info/inverse/disabled` | color modifier |

### Never Do
- Never hardcode icon name strings in components — always use `ICONS.*` constants
- Never set icon color via inline style — use the `color` prop which maps to design tokens
- Never use `<img>` for Material Icons — always use the `Icon` component

## Definition of Done Checklist

A feature is complete only when ALL of the following are true:

- [ ] Folder structure followed
- [ ] Uses reusable components
- [ ] Uses Design Tokens (no hardcoded values)
- [ ] Uses BEM methodology
- [ ] Responsive across mobile, tablet, desktop
- [ ] Accessible (WCAG 2.2 AA)
- [ ] No duplicated code
- [ ] Uses centralized services for API calls
- [ ] Uses reusable hooks where applicable
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Validation completed
- [ ] No console errors
