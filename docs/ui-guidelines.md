# Shuttle Booking System — UI Guidelines

---

## Table of Contents

1. [UI Design Philosophy](#1-ui-design-philosophy)
2. [Design System](#2-design-system)
3. [Design Tokens](#3-design-tokens)
4. [Layout Guidelines](#4-layout-guidelines)
5. [Component Guidelines](#5-component-guidelines)
6. [Component Library](#6-component-library)
7. [Forms](#7-forms)
8. [Icons](#8-icons)
9. [Accessibility](#9-accessibility)
10. [Responsive Design](#10-responsive-design)
11. [Theme Support](#11-theme-support)
12. [SCSS Architecture](#12-scss-architecture)
13. [CSS Guidelines](#13-css-guidelines)
14. [UI Performance](#14-ui-performance)
15. [Future Enhancements](#15-future-enhancements)

---

## 1. UI Design Philosophy

The Shuttle Booking System UI is designed to be used daily by employees, drivers, and administrators — many of whom are non-technical users accessing the application on mobile devices. The design philosophy prioritizes clarity, speed, and reliability over visual complexity.

### Core Principles

| Principle | Description |
|---|---|
| Simplicity | Every screen presents only the information and actions relevant to the current task. No clutter, no unnecessary decoration. |
| Consistency | Every interaction, color, spacing, and typographic choice follows the Design System. Users should never be surprised by inconsistent behavior. |
| Accessibility | The application is usable by everyone, including users with visual, motor, or cognitive impairments. WCAG 2.2 AA is the minimum standard. |
| Scalability | The component architecture supports adding new features, screens, and roles without redesigning existing UI. |
| Component Reusability | Every UI element is a self-contained, reusable component. No screen-specific one-off styles. |
| Mobile Friendly | All layouts and interactions are designed for touch-first usage, supporting the future React Native migration. |
| Responsive Design | The application adapts gracefully from 320px mobile screens to 1920px desktop monitors. |

---

## 2. Design System

The application uses a centralized Design System — a single source of truth for all visual and interaction decisions. Every color, spacing value, font size, border radius, shadow, and animation is defined once and consumed everywhere via Design Tokens.

This approach mirrors enterprise design systems such as IBM Carbon, Atlassian Design System, and Microsoft Fluent UI.

| System Layer | Technology | Purpose |
|---|---|---|
| Design Tokens | CSS Custom Properties (`--token-name`) | Single source of truth for all design values |
| Styling | SCSS | Consumes tokens, applies BEM structure |
| Components | React 19 | Renders UI using token-based SCSS |
| Icons | Lucide React | Consistent, accessible icon set |
| Layout | CSS Flexbox + Grid | Responsive, structured layouts |

---

## 3. Design Tokens

All design decisions are expressed as CSS Custom Properties defined in `styles/_variables.scss` and applied globally via `:root`. No hardcoded values are permitted anywhere in the codebase.

### 3.1 Color Tokens

```scss
:root {
  /* Brand */
  --color-primary:          #1D6AE5;
  --color-primary-hover:    #1558C0;
  --color-primary-active:   #0F46A0;
  --color-primary-light:    #E8F0FD;

  --color-secondary:        #6B7280;
  --color-secondary-hover:  #4B5563;

  /* Semantic */
  --color-success:          #16A34A;
  --color-success-light:    #DCFCE7;
  --color-warning:          #D97706;
  --color-warning-light:    #FEF3C7;
  --color-danger:           #DC2626;
  --color-danger-light:     #FEE2E2;
  --color-info:             #0891B2;
  --color-info-light:       #CFFAFE;

  /* Background */
  --color-bg-base:          #F9FAFB;
  --color-bg-surface:       #FFFFFF;
  --color-bg-subtle:        #F3F4F6;
  --color-bg-overlay:       rgba(0, 0, 0, 0.5);

  /* Border */
  --color-border:           #E5E7EB;
  --color-border-strong:    #D1D5DB;
  --color-border-focus:     #1D6AE5;

  /* Text */
  --color-text-primary:     #111827;
  --color-text-secondary:   #6B7280;
  --color-text-disabled:    #9CA3AF;
  --color-text-inverse:     #FFFFFF;
  --color-text-link:        #1D6AE5;

  /* States */
  --color-hover-bg:         #F3F4F6;
  --color-focus-ring:       rgba(29, 106, 229, 0.3);
  --color-disabled-bg:      #F3F4F6;
  --color-disabled-text:    #9CA3AF;
}
```

### 3.2 Typography Tokens

```scss
:root {
  /* Font Family */
  --font-family-base:       'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-family-mono:       'JetBrains Mono', 'Fira Code', monospace;

  /* Font Sizes */
  --font-size-xs:           0.75rem;    /* 12px */
  --font-size-sm:           0.875rem;   /* 14px */
  --font-size-md:           1rem;       /* 16px — base */
  --font-size-lg:           1.125rem;   /* 18px */
  --font-size-xl:           1.25rem;    /* 20px */
  --font-size-2xl:          1.5rem;     /* 24px */
  --font-size-3xl:          1.875rem;   /* 30px */
  --font-size-4xl:          2.25rem;    /* 36px */

  /* Font Weight */
  --font-weight-regular:    400;
  --font-weight-medium:     500;
  --font-weight-semibold:   600;
  --font-weight-bold:       700;

  /* Line Height */
  --line-height-tight:      1.25;
  --line-height-normal:     1.5;
  --line-height-relaxed:    1.75;

  /* Letter Spacing */
  --letter-spacing-tight:   -0.025em;
  --letter-spacing-normal:  0em;
  --letter-spacing-wide:    0.025em;
  --letter-spacing-wider:   0.05em;
}
```

### 3.3 Spacing Tokens

```scss
:root {
  --space-1:    0.25rem;   /* 4px */
  --space-2:    0.5rem;    /* 8px */
  --space-3:    0.75rem;   /* 12px */
  --space-4:    1rem;      /* 16px */
  --space-5:    1.25rem;   /* 20px */
  --space-6:    1.5rem;    /* 24px */
  --space-8:    2rem;      /* 32px */
  --space-10:   2.5rem;    /* 40px */
  --space-12:   3rem;      /* 48px */
  --space-16:   4rem;      /* 64px */
  --space-20:   5rem;      /* 80px */
  --space-24:   6rem;      /* 96px */
}
```

### 3.4 Border Radius Tokens

```scss
:root {
  --radius-sm:      0.25rem;   /* 4px */
  --radius-md:      0.375rem;  /* 6px */
  --radius-lg:      0.5rem;    /* 8px */
  --radius-xl:      0.75rem;   /* 12px */
  --radius-2xl:     1rem;      /* 16px */
  --radius-pill:    9999px;
  --radius-circle:  50%;
}
```

### 3.5 Shadow Tokens

```scss
:root {
  --shadow-sm:      0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md:      0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg:      0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl:      0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --shadow-focus:   0 0 0 3px var(--color-focus-ring);
  --shadow-card:    0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}
```

### 3.6 Transition Tokens

```scss
:root {
  --duration-fast:      100ms;
  --duration-normal:    200ms;
  --duration-slow:      300ms;
  --duration-slower:    500ms;

  --ease-default:       cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in:            cubic-bezier(0.4, 0, 1, 1);
  --ease-out:           cubic-bezier(0, 0, 0.2, 1);
  --ease-spring:        cubic-bezier(0.34, 1.56, 0.64, 1);

  --transition-hover:   all var(--duration-normal) var(--ease-default);
  --transition-focus:   box-shadow var(--duration-fast) var(--ease-default);
}
```

---

## 4. Layout Guidelines

### 4.1 Application Shell

```
┌─────────────────────────────────────────────────────┐
│                      HEADER                         │
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│   SIDEBAR    │         MAIN CONTENT AREA            │
│  (nav menu)  │                                      │
│              │                                      │
├──────────────┴──────────────────────────────────────┤
│                      FOOTER                         │
└─────────────────────────────────────────────────────┘
```

| Zone | Token | Value |
|---|---|---|
| Header height | `--header-height` | `64px` |
| Sidebar width (expanded) | `--sidebar-width` | `256px` |
| Sidebar width (collapsed) | `--sidebar-collapsed-width` | `64px` |
| Max content width | `--content-max-width` | `1280px` |
| Content padding | `--content-padding` | `var(--space-6)` |
| Footer height | `--footer-height` | `48px` |

### 4.2 Grid System

The layout uses a 12-column CSS Grid system.

```scss
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-6);
}
```

### 4.3 Responsive Breakpoints

| Breakpoint | Token | Width | Target |
|---|---|---|---|
| Mobile | `--bp-mobile` | `< 640px` | Small phones |
| Tablet | `--bp-tablet` | `640px – 1024px` | Tablets, large phones |
| Desktop | `--bp-desktop` | `1024px – 1280px` | Laptops |
| Wide | `--bp-wide` | `> 1280px` | Large monitors |

```scss
// SCSS Breakpoint Mixins
@mixin mobile  { @media (max-width: 639px) { @content; } }
@mixin tablet  { @media (min-width: 640px) and (max-width: 1023px) { @content; } }
@mixin desktop { @media (min-width: 1024px) { @content; } }
@mixin wide    { @media (min-width: 1280px) { @content; } }
```

---

## 5. Component Guidelines

Every component in the application must follow these standards without exception.

| Guideline | Rule |
|---|---|
| Single Responsibility | Each component does one thing. A Button renders a button. A Card renders a card. |
| Reusable | Components accept props to configure their appearance and behavior. No screen-specific logic inside reusable components. |
| Configurable via Props | Variants, sizes, states, and content are all controlled through props. |
| Stateless Where Possible | Presentational components hold no internal state. State lives in hooks or context. |
| Accessible | Every component includes appropriate ARIA attributes, keyboard support, and focus management. |
| Responsive | Components adapt to their container width using relative units and responsive tokens. |
| Design Token Based | All colors, spacing, typography, and shadows reference CSS custom properties. No hardcoded values. |
| No Hardcoded Colors | `color: #1D6AE5` is forbidden. `color: var(--color-primary)` is required. |
| No Inline Styles | `style={{ color: 'red' }}` is forbidden. All styles belong in SCSS files. |
| No Business Logic | Reusable components do not call APIs, validate business rules, or manage application state. |
| BEM Naming | All CSS classes follow BEM: `block__element--modifier`. |

---

## 6. Component Library

### Layout Components
`AppLayout` `Header` `Sidebar` `Footer` `TopNavigation` `PageContainer` `Section` `ContentWrapper` `Grid` `Stack` `Divider` `Spacer`

### Navigation Components
`Breadcrumb` `Tabs` `Pagination` `Menu` `DropdownMenu` `ContextMenu` `NavigationItem`

### Form Components
`Button` `IconButton` `Input` `PasswordInput` `Textarea` `Select` `Autocomplete` `Checkbox` `RadioButton` `Switch` `DatePicker` `TimePicker` `SearchInput` `FormLabel` `FormGroup` `ValidationMessage` `HelperText`

### Display Components
`Card` `BookingCard` `ShuttleCard` `BranchCard` `EmployeeCard` `DriverCard` `StatusBadge` `Avatar` `Chip` `Tag` `Tooltip` `Accordion` `Timeline` `ProgressBar` `StatisticCard` `MetricCard` `EmptyState` `SkeletonLoader` `Spinner`

### Feedback Components
`Alert` `Toast` `Snackbar` `Modal` `ConfirmationDialog` `LoadingOverlay` `ErrorState` `SuccessState` `WarningBanner`

### Data Components
`Table` `TableRow` `TableHeader` `TableCell` `List` `ListItem` `DataGrid` `FilterPanel` `SearchPanel` `SortMenu`

### Booking Components
`BookingSummary` `BookingStatus` `SeatCounter` `SeatAvailability` `BookingTimeline` `BookingHistoryCard` `BookingConfirmation` `CancelBookingDialog`

### Shuttle Components
`ShuttleScheduleCard` `ShuttleRoute` `ShuttleTiming` `SeatAvailabilityBadge` `DriverInformationCard` `BranchInformationCard`

### Dashboard Components
`DashboardHeader` `DashboardCard` `StatisticsCard` `RecentBookings` `TodaysShuttle` `QuickActions` `NotificationsPanel` `UpcomingShuttle`

---

## 7. Forms

### Standards

| Attribute | Standard |
|---|---|
| Label Position | Above the input field. Never placeholder-only. |
| Required Indicator | Red asterisk `*` after the label text. |
| Validation Timing | On blur (when field loses focus) and on form submit. |
| Error Message Position | Below the input field, in `--color-danger`. |
| Error Icon | Lucide `AlertCircle` icon inline with the error message. |
| Disabled State | `opacity: 0.5`, `cursor: not-allowed`, no interaction. |
| Readonly State | Styled differently from disabled — visually clear but not editable. |
| Loading State | Input shows a spinner and is non-interactive during async operations. |
| Placeholder Text | Describes the expected format, not the label. Example: `e.g. 09:00` not `Enter time`. |
| Helper Text | Shown below the input in `--color-text-secondary` to provide additional context. |

---

## 8. Icons

The application uses **Lucide React** as the icon library.

**Why Lucide React:**
- Consistent stroke-based design that scales cleanly at all sizes
- Tree-shakeable — only imported icons are bundled
- Accessible — supports `aria-label` and `aria-hidden`
- Actively maintained with a large icon set

### Icon Usage Standards

| Rule | Detail |
|---|---|
| Size | Use token-based sizes: `16px` (sm), `20px` (md), `24px` (lg) |
| Color | Always inherit from parent or use a color token. Never hardcode. |
| Decorative Icons | Add `aria-hidden="true"` to icons that are purely decorative. |
| Meaningful Icons | Add `aria-label` to icons that convey meaning without accompanying text. |
| Icon + Label | When an icon appears alongside a text label, the icon is decorative — use `aria-hidden`. |
| Standalone Icon Buttons | Must have a visible or screen-reader-accessible label. |

---

## 9. Accessibility

The application targets **WCAG 2.2 Level AA** compliance.

| Requirement | Standard |
|---|---|
| Keyboard Navigation | All interactive elements are reachable and operable via keyboard alone. Tab order follows visual reading order. |
| Focus Indicators | All focusable elements display a visible focus ring using `--shadow-focus`. The default browser outline must not be removed without a replacement. |
| Color Contrast | Text on background must meet a minimum contrast ratio of 4.5:1 (normal text) and 3:1 (large text). |
| ARIA Labels | All interactive elements without visible text labels must have `aria-label` or `aria-labelledby`. |
| Semantic HTML | Use `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>`, `<section>` for structure. |
| Screen Reader Support | Dynamic content changes (toasts, modals, status updates) must be announced using `aria-live` regions. |
| Error Announcements | Form validation errors must be announced to screen readers using `role="alert"` or `aria-live="assertive"`. |
| Images | All `<img>` elements must have descriptive `alt` text. Decorative images use `alt=""`. |
| Touch Targets | All interactive elements must have a minimum touch target size of 44×44px on mobile. |

---

## 10. Responsive Design

### Strategy

The application uses a **desktop-first** layout with responsive adaptations for tablet and mobile. All layouts must be fully functional and usable on a 375px wide mobile screen.

| Breakpoint | Layout Changes |
|---|---|
| Desktop (≥1024px) | Sidebar visible, full table columns, multi-column card grids |
| Tablet (640–1023px) | Sidebar collapses to icon-only, reduced table columns, 2-column grids |
| Mobile (<640px) | Sidebar becomes bottom navigation or hamburger drawer, single-column layout, stacked cards |

### Responsive Navigation
- Desktop: persistent left sidebar with labels
- Tablet: collapsed sidebar with icons only, labels on hover
- Mobile: bottom tab bar or hamburger menu drawer

### Responsive Tables
- Desktop: full table with all columns visible
- Tablet: hide lower-priority columns
- Mobile: transform table rows into stacked card-style list items

### Responsive Forms
- Desktop: multi-column form layouts where appropriate
- Mobile: single-column, full-width inputs with large touch targets

### Touch-Friendly Controls
- Minimum tap target: 44×44px
- Adequate spacing between interactive elements to prevent mis-taps
- Swipe gestures supported where appropriate (e.g., dismissing toasts)

---

## 11. Theme Support

### Light Theme (Default)

The default theme uses a clean white surface with blue primary accents. All token values defined in Section 3 represent the light theme.

### Dark Theme

Dark theme overrides are applied by adding a `data-theme="dark"` attribute to the `<html>` element. All dark theme values are defined as token overrides:

```scss
[data-theme="dark"] {
  --color-bg-base:        #0F172A;
  --color-bg-surface:     #1E293B;
  --color-bg-subtle:      #334155;
  --color-text-primary:   #F1F5F9;
  --color-text-secondary: #94A3B8;
  --color-border:         #334155;
  --color-border-strong:  #475569;
}
```

### Theme Rules

- All colors must come from Design Tokens — never hardcoded
- Components must not contain any theme-specific logic
- Theme switching is handled at the token level only
- Future themes (high contrast, brand themes) require only a new token override block

---

## 12. SCSS Architecture

```
src/styles/
├── _variables.scss     # All CSS custom property definitions (Design Tokens)
├── _theme.scss         # Dark theme and future theme token overrides
├── _typography.scss    # Base typographic styles (headings, body, links)
├── _mixins.scss        # Reusable SCSS mixins (breakpoints, flex helpers, truncate)
├── _functions.scss     # SCSS utility functions (rem conversion, color manipulation)
├── _reset.scss         # CSS reset / normalize — removes browser default styles
├── _utilities.scss     # Utility classes (.sr-only, .truncate, .visually-hidden)
└── styles.scss         # Root entry — imports all partials in correct order
```

Each React component has its own co-located SCSS file:

```
src/components/Button/
├── Button.jsx
├── Button.scss         # Scoped BEM styles for Button only
└── index.js
```

### Import Order in `styles.scss`

```scss
@use 'variables';
@use 'reset';
@use 'typography';
@use 'mixins';
@use 'functions';
@use 'utilities';
@use 'theme';
```

---

## 13. CSS Guidelines

| Rule | Detail |
|---|---|
| CSS Variables | All values reference `var(--token-name)`. No raw values in component SCSS. |
| BEM Naming | Block: `.button`, Element: `.button__icon`, Modifier: `.button--primary` |
| Flexbox First | Use Flexbox for component-level layout (alignment, spacing within a component). |
| CSS Grid | Use Grid for page-level layout (sidebar + content, card grids). |
| No `!important` | `!important` is forbidden. Specificity issues must be resolved by restructuring selectors. |
| Shallow Selectors | Maximum nesting depth of 3 levels. Deep nesting creates brittle, hard-to-maintain CSS. |
| No Deep Nesting | Avoid `.parent .child .grandchild .element` — use BEM modifiers instead. |
| Utility Classes | Use sparingly and only for truly universal utilities (`.sr-only`, `.truncate`). |
| Relative Units | Use `rem` for font sizes and spacing. Use `%` or `fr` for layout widths. |
| No Inline Styles | All styles belong in SCSS files. `style={{}}` props are forbidden except for dynamic values (e.g., progress bar width). |

---

## 14. UI Performance

| Guideline | Detail |
|---|---|
| Minimal DOM | Avoid unnecessary wrapper elements. Every DOM node has a purpose. |
| Optimized Rendering | Presentational components should be pure — same props always produce the same output. |
| Memoization | Use `React.memo` for expensive list items. Use `useMemo` and `useCallback` where re-renders are measurable. |
| Lazy Loading | Large page components (Admin Reports, Data Grids) are loaded with `React.lazy` and `Suspense`. |
| Code Splitting | Each route is a separate chunk. Vite handles this automatically with dynamic imports. |
| Image Optimization | Use appropriate image formats (WebP). Specify `width` and `height` to prevent layout shift. |
| Skeleton Loaders | Show skeleton placeholders during data fetching instead of blank screens or spinners for content-heavy pages. |
| Avoid Prop Drilling | Use Context or custom hooks to share state. Deep prop chains degrade readability and performance. |

---

## 15. Future Enhancements

| Enhancement | Description |
|---|---|
| RTL Support | Add `dir="rtl"` support by using logical CSS properties (`margin-inline-start` instead of `margin-left`). Token values remain unchanged. |
| Localization | Integrate `react-i18next` for multi-language support. All user-facing strings are externalized to translation files. |
| Theme Switching | Implement a ThemeContext that persists the user's theme preference to localStorage and applies `data-theme` to the document root. |
| Animation System | Define a motion token set for entrance, exit, and transition animations. Respect `prefers-reduced-motion`. |
| Design Token Automation | Export tokens from a design tool (Figma Tokens, Style Dictionary) to auto-generate `_variables.scss`. |
| Storybook Integration | Document every component in Storybook with all variants, states, and accessibility notes. |

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*


## 16. Prefix name
always use prefix of sb- for bem classes 