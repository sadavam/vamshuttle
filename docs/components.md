# Shuttle Booking System — Component Architecture

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [Component Design Principles](#2-component-design-principles)
3. [Component Categories](#3-component-categories)
4. [Component Folder Structure](#4-component-folder-structure)
5. [Component Standards](#5-component-standards)
6. [Common Props](#6-common-props)
7. [Component Variants](#7-component-variants)
8. [Component Naming Convention](#8-component-naming-convention)
9. [Accessibility Standards](#9-accessibility-standards)
10. [Performance Guidelines](#10-performance-guidelines)
11. [Future Components](#11-future-components)

---

## 1. Purpose

Reusable components are the foundation of a scalable React application. Rather than building screens as monolithic blocks of JSX, every piece of UI is decomposed into self-contained, independently testable, and independently reusable components.

### Benefits

| Benefit | Description |
|---|---|
| Reusability | A Button built once is used across every screen, every role, and every feature. Changes propagate everywhere automatically. |
| Maintainability | When a component has a single responsibility, bugs are isolated and fixes are localized. No change in one screen accidentally breaks another. |
| Consistency | Every button, card, badge, and input looks and behaves identically because they are the same component — not copies of each other. |
| Accessibility | Accessibility attributes, keyboard support, and ARIA roles are implemented once per component and inherited everywhere it is used. |
| Scalability | New features are assembled from existing components. The component library grows incrementally without duplication. |
| AI Code Generation | Well-defined components with documented props and variants allow AI tools to generate feature screens accurately and consistently. |

---

## 2. Component Design Principles

Every component in this system must adhere to the following principles without exception.

| Principle | Rule |
|---|---|
| Single Responsibility | Each component does exactly one thing. A `Button` renders a button. A `BookingCard` renders a booking card. Neither does both. |
| Reusable | Components are not tied to a specific screen or feature. They accept props to configure their content and behavior. |
| Configurable via Props | All variations in appearance, content, and behavior are controlled through props. No internal hardcoded decisions. |
| Stateless Where Possible | Presentational components hold no internal state. State lives in custom hooks, context, or parent components. |
| Accessible | Every component includes ARIA attributes, keyboard support, and visible focus indicators by default. |
| Responsive | Components adapt to their container using relative units and responsive design tokens. |
| Design Token Based | All colors, spacing, typography, and shadows reference CSS custom properties from `_variables.scss`. |
| No Hardcoded Colors | `color: #1D6AE5` is forbidden. `color: var(--color-primary)` is required. |
| No Inline Styles | `style={{ color: 'red' }}` is forbidden. All styles belong in co-located SCSS files. |
| No Business Logic | Reusable components do not call APIs, validate business rules, or manage application state. They render what they receive. |

---

## 3. Component Categories

### 3.1 Layout Components

Responsible for the structural shell of the application. These components define how content is arranged on screen.

| Component | Responsibility |
|---|---|
| `AppLayout` | Root layout wrapper. Composes Header, Sidebar, main content area, and Footer. |
| `Header` | Top application bar. Contains logo, page title, user avatar, and notification icon. |
| `Sidebar` | Left navigation panel. Contains role-specific navigation links. Collapsible on tablet. |
| `Footer` | Bottom application bar. Contains copyright and version information. |
| `TopNavigation` | Horizontal navigation bar used as an alternative to Sidebar on mobile. |
| `PageContainer` | Wraps each page's content. Applies consistent max-width and padding. |
| `Section` | Semantic section wrapper with optional title and description. |
| `ContentWrapper` | Inner content area with standard padding and background surface. |
| `Grid` | 12-column CSS Grid layout component. Accepts column span props. |
| `Stack` | Flexbox-based vertical or horizontal stacking component with configurable gap. |
| `Divider` | Horizontal or vertical visual separator. |
| `Spacer` | Invisible spacing element. Accepts `size` prop mapped to spacing tokens. |

---

### 3.2 Navigation Components

| Component | Responsibility |
|---|---|
| `Breadcrumb` | Shows the current page's location within the application hierarchy. |
| `Tabs` | Horizontal tab navigation. Manages active tab state. Accessible with keyboard. |
| `Pagination` | Page navigation for lists and tables. Shows current page, total pages, and prev/next controls. |
| `Menu` | Vertical navigation menu. Used inside Sidebar. |
| `DropdownMenu` | Floating menu triggered by a button click. Used for action menus and user profile. |
| `ContextMenu` | Right-click or long-press triggered menu. |
| `NavigationItem` | Single navigation link item used inside Menu or Sidebar. Active state aware. |

---

### 3.3 Form Components

| Component | Responsibility |
|---|---|
| `Button` | Primary interactive action element. Supports multiple variants and sizes. |
| `IconButton` | Button with only an icon and no visible label. Requires `aria-label`. |
| `Input` | Standard text input field. Supports label, helper text, validation, and error states. |
| `PasswordInput` | Input with show/hide password toggle. |
| `Textarea` | Multi-line text input. Supports auto-resize. |
| `Select` | Dropdown selection input. Supports single selection. |
| `Autocomplete` | Select with search/filter capability. |
| `Checkbox` | Boolean toggle input. Supports indeterminate state. |
| `RadioButton` | Single-selection from a group of options. |
| `Switch` | Toggle switch for binary on/off settings. |
| `DatePicker` | Calendar-based date selection input. |
| `TimePicker` | Time selection input. Used for shuttle departure time configuration. |
| `SearchInput` | Input with search icon and optional clear button. |
| `FormLabel` | Accessible label element associated with a form control. |
| `FormGroup` | Wrapper that groups a label, input, helper text, and validation message. |
| `ValidationMessage` | Displays inline field-level validation error. |
| `HelperText` | Displays supplementary guidance below a form field. |

---

### 3.4 Display Components

| Component | Responsibility |
|---|---|
| `Card` | General-purpose content container with surface background and shadow. |
| `BookingCard` | Displays a single booking summary — shuttle, date, time, status. |
| `ShuttleCard` | Displays shuttle details — type, route, departure time, seat availability. |
| `BranchCard` | Displays branch information — name, address, shuttle count. |
| `EmployeeCard` | Displays employee profile summary — name, department, branch. |
| `DriverCard` | Displays driver information — name, assigned shuttle, contact. |
| `StatusBadge` | Colored badge indicating a status value (Confirmed, Cancelled, Onboarded, Missed). |
| `Avatar` | Circular user avatar. Supports image, initials fallback, and size variants. |
| `Chip` | Small interactive or display tag. Used for filters and selections. |
| `Tag` | Non-interactive label tag. Used for categorization. |
| `Tooltip` | Floating informational label shown on hover or focus. |
| `Accordion` | Expandable/collapsible content section. |
| `Timeline` | Vertical timeline of events. Used for booking history. |
| `ProgressBar` | Horizontal progress indicator. Used for seat occupancy display. |
| `StatisticCard` | Displays a single metric with label, value, and optional trend indicator. |
| `MetricCard` | Dashboard card showing a key performance metric. |
| `EmptyState` | Displayed when a list or page has no data. Includes illustration, message, and optional action. |
| `SkeletonLoader` | Animated placeholder shown during data loading. Matches the shape of the content it replaces. |
| `Spinner` | Circular loading indicator for inline or overlay loading states. |

---

### 3.5 Feedback Components

| Component | Responsibility |
|---|---|
| `Alert` | Inline contextual message. Variants: success, warning, danger, info. |
| `Toast` | Temporary floating notification. Auto-dismisses after a configurable duration. |
| `Snackbar` | Bottom-anchored notification. Used for action confirmations. |
| `Modal` | Overlay dialog for focused tasks. Traps focus. Dismissible via Escape key. |
| `ConfirmationDialog` | Specialized modal for destructive action confirmation (e.g., Cancel Booking, Delete Shuttle). |
| `LoadingOverlay` | Full-screen or section-level overlay with spinner during async operations. |
| `ErrorState` | Full-page or section error display with message and retry action. |
| `SuccessState` | Full-page or section success display with message and next action. |
| `WarningBanner` | Persistent top-of-page warning strip for system-level notices. |

---

### 3.6 Data Components

| Component | Responsibility |
|---|---|
| `Table` | Structured data table with sortable columns and responsive behavior. |
| `TableRow` | Single row within a Table. |
| `TableHeader` | Column header cell with optional sort indicator. |
| `TableCell` | Data cell within a TableRow. |
| `List` | Vertical list container. |
| `ListItem` | Single item within a List. |
| `DataGrid` | Advanced table with built-in pagination, sorting, and filtering. Used in Admin views. |
| `FilterPanel` | Sidebar or inline panel for applying filters to a data list. |
| `SearchPanel` | Combined search input and filter controls. |
| `SortMenu` | Dropdown for selecting sort field and direction. |

---

### 3.7 Booking Components

Domain-specific components for the booking feature. These compose common components with booking-specific data shapes.

| Component | Responsibility |
|---|---|
| `BookingSummary` | Displays full booking details — employee, shuttle, date, status, reference. |
| `BookingStatus` | Renders the current booking status with appropriate color and icon. |
| `SeatCounter` | Displays available vs. total seats with a visual indicator. |
| `SeatAvailability` | Shows seat availability as a progress bar and numeric count. |
| `BookingTimeline` | Chronological timeline of a booking's status changes. |
| `BookingHistoryCard` | Compact card for displaying a past booking in the history list. |
| `BookingConfirmation` | Full confirmation screen component shown after successful reservation. |
| `CancelBookingDialog` | Confirmation dialog specifically for the cancel booking action. |

---

### 3.8 Shuttle Components

| Component | Responsibility |
|---|---|
| `ShuttleScheduleCard` | Displays a shuttle's schedule — type, route, departure time, available seats. |
| `ShuttleRoute` | Visual representation of the shuttle's origin and destination. |
| `ShuttleTiming` | Displays departure and estimated arrival time. |
| `SeatAvailabilityBadge` | Badge showing available seat count. Color changes based on availability level. |
| `DriverInformationCard` | Displays driver name, contact, and assigned shuttle. |
| `BranchInformationCard` | Displays branch name, address, and associated shuttle count. |

---

### 3.9 Dashboard Components

| Component | Responsibility |
|---|---|
| `DashboardHeader` | Page header for dashboard screens. Shows greeting, date, and quick stats. |
| `DashboardCard` | Generic dashboard widget container. |
| `StatisticsCard` | Shows a key metric with label, value, icon, and optional change indicator. |
| `RecentBookings` | List of the employee's most recent bookings. |
| `TodaysShuttle` | Highlights the employee's active booking for today. |
| `QuickActions` | Grid of shortcut action buttons for common tasks. |
| `NotificationsPanel` | Slide-in panel showing recent notifications. |
| `UpcomingShuttle` | Card showing the next scheduled shuttle for the employee. |

---

## 4. Component Folder Structure

Every component lives in its own folder under `src/components/`. The folder name matches the component name in PascalCase.

```
src/components/
│
├── common/
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.scss
│   │   └── index.js
│   │
│   ├── Input/
│   │   ├── Input.jsx
│   │   ├── Input.scss
│   │   └── index.js
│   │
│   ├── Card/
│   │   ├── Card.jsx
│   │   ├── Card.scss
│   │   └── index.js
│   │
│   ├── Modal/
│   │   ├── Modal.jsx
│   │   ├── Modal.scss
│   │   └── index.js
│   │
│   └── StatusBadge/
│       ├── StatusBadge.jsx
│       ├── StatusBadge.scss
│       └── index.js
│
├── booking/
│   ├── BookingCard/
│   │   ├── BookingCard.jsx
│   │   ├── BookingCard.scss
│   │   └── index.js
│   │
│   ├── BookingConfirmation/
│   │   ├── BookingConfirmation.jsx
│   │   ├── BookingConfirmation.scss
│   │   └── index.js
│   │
│   └── CancelBookingDialog/
│       ├── CancelBookingDialog.jsx
│       ├── CancelBookingDialog.scss
│       └── index.js
│
├── shuttle/
│   ├── ShuttleScheduleCard/
│   │   ├── ShuttleScheduleCard.jsx
│   │   ├── ShuttleScheduleCard.scss
│   │   └── index.js
│   │
│   └── SeatAvailabilityBadge/
│       ├── SeatAvailabilityBadge.jsx
│       ├── SeatAvailabilityBadge.scss
│       └── index.js
│
├── dashboard/
│   ├── StatisticsCard/
│   │   ├── StatisticsCard.jsx
│   │   ├── StatisticsCard.scss
│   │   └── index.js
│   │
│   └── TodaysShuttle/
│       ├── TodaysShuttle.jsx
│       ├── TodaysShuttle.scss
│       └── index.js
│
└── layout/
    ├── AppLayout/
    │   ├── AppLayout.jsx
    │   ├── AppLayout.scss
    │   └── index.js
    │
    ├── Header/
    │   ├── Header.jsx
    │   ├── Header.scss
    │   └── index.js
    │
    └── Sidebar/
        ├── Sidebar.jsx
        ├── Sidebar.scss
        └── index.js
```

**Why feature-specific components are separated from common components:**

Common components (`Button`, `Input`, `Card`) have no knowledge of the application domain. They can be extracted into a standalone design system library at any time. Feature components (`BookingCard`, `ShuttleScheduleCard`) are domain-aware — they know about booking statuses, shuttle types, and branch names. Mixing them would make the common library impossible to extract and reuse.

---

## 5. Component Standards

Every component must be documented with the following attributes before development begins.

### Example: Button

**Purpose:** The primary interactive action element. Used for all user-initiated actions throughout the application.

**Responsibilities:**
- Render a clickable button with configurable label, icon, variant, and size
- Communicate loading state during async operations
- Prevent interaction when disabled or loading
- Provide accessible keyboard and screen reader support

**Props:**

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| `label` | string | — | Yes | Button text content |
| `variant` | string | `primary` | No | Visual style: `primary`, `secondary`, `outline`, `danger`, `ghost`, `link` |
| `size` | string | `md` | No | Size: `sm`, `md`, `lg` |
| `disabled` | boolean | `false` | No | Disables interaction |
| `loading` | boolean | `false` | No | Shows spinner, disables interaction |
| `icon` | node | — | No | Lucide icon component rendered before label |
| `iconPosition` | string | `left` | No | Icon position: `left`, `right` |
| `type` | string | `button` | No | HTML button type: `button`, `submit`, `reset` |
| `onClick` | function | — | No | Click event handler |
| `className` | string | — | No | Additional CSS class names |
| `id` | string | — | No | HTML id attribute |

**States:** Default, Hover, Focus, Active, Disabled, Loading

**Accessibility:**
- Uses native `<button>` element
- `disabled` attribute set when disabled or loading
- `aria-busy="true"` set when loading
- Focus ring visible via `--shadow-focus` token

**Responsive Behaviour:** Full-width on mobile when `fullWidth` prop is true. Otherwise, width is determined by content.

**Variants:** `primary`, `secondary`, `outline`, `danger`, `ghost`, `link`

**BEM Classes:**
```
.button
.button__icon
.button__label
.button__spinner
.button--primary
.button--secondary
.button--outline
.button--danger
.button--ghost
.button--link
.button--sm
.button--lg
.button--loading
.button--disabled
.button--full-width
```

---

### Example: StatusBadge

**Purpose:** Displays a booking or shuttle status with a color-coded visual indicator.

**Props:**

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| `status` | string | — | Yes | Status value: `Confirmed`, `Cancelled`, `Onboarded`, `Missed`, `Active`, `Disabled` |
| `size` | string | `md` | No | Size: `sm`, `md` |
| `className` | string | — | No | Additional CSS class names |

**States:** Determined entirely by `status` prop.

**Status → Visual Mapping:**

| Status | Color Token | Icon |
|---|---|---|
| `Confirmed` | `--color-success` | `CheckCircle` |
| `Cancelled` | `--color-danger` | `XCircle` |
| `Onboarded` | `--color-primary` | `LogIn` |
| `Missed` | `--color-warning` | `AlertCircle` |
| `Active` | `--color-success` | `Circle` |
| `Disabled` | `--color-text-disabled` | `MinusCircle` |

---

## 6. Common Props

The following props are shared across multiple components and follow a consistent naming convention throughout the entire component library.

| Prop | Type | Description |
|---|---|---|
| `id` | string | HTML `id` attribute. Used for accessibility associations. |
| `className` | string | Additional CSS class names appended to the component's root element. |
| `children` | node | Child elements rendered inside the component. |
| `variant` | string | Controls the visual style of the component (e.g., `primary`, `secondary`, `danger`). |
| `size` | string | Controls the size of the component: `sm`, `md`, `lg`. |
| `disabled` | boolean | Disables all interaction. Applies disabled visual state. |
| `loading` | boolean | Shows a loading indicator. Disables interaction during async operations. |
| `icon` | node | A Lucide React icon component rendered within the component. |
| `label` | string | Text label for the component. Used as visible text or `aria-label`. |
| `onClick` | function | Click event handler. |
| `onChange` | function | Change event handler for form inputs. |
| `isVisible` | boolean | Controls visibility of overlay components (Modal, Drawer, Tooltip). |
| `status` | string | Domain-specific status value (booking status, shuttle status). |
| `type` | string | HTML element type attribute (e.g., `button`, `submit`, `text`, `password`). |
| `placeholder` | string | Placeholder text for input fields. |
| `value` | string/number | Controlled value for form inputs. |
| `defaultValue` | string/number | Uncontrolled default value for form inputs. |
| `error` | string | Error message to display below a form field. |
| `helperText` | string | Helper text to display below a form field. |
| `required` | boolean | Marks a form field as required. |
| `readOnly` | boolean | Makes a form field read-only. |
| `fullWidth` | boolean | Makes the component span the full width of its container. |

---

## 7. Component Variants

### Button Variants

| Variant | Use Case |
|---|---|
| `primary` | Main call-to-action. Reserve Seat, Login, Save. |
| `secondary` | Secondary actions. View Details, Edit. |
| `outline` | Tertiary actions. Less visual weight than secondary. |
| `danger` | Destructive actions. Cancel Booking, Delete Shuttle. |
| `ghost` | Minimal visual weight. Icon buttons, sidebar items. |
| `link` | Inline text-style action. Looks like a hyperlink. |

### Card Variants

| Variant | Use Case |
|---|---|
| `default` | Standard surface card with subtle shadow. |
| `outlined` | Card with visible border, no shadow. |
| `interactive` | Card with hover state. Used for clickable shuttle/booking cards. |
| `elevated` | Card with stronger shadow for emphasis. |

### Modal Variants

| Variant | Use Case |
|---|---|
| `sm` | Simple confirmation dialogs. |
| `md` | Standard forms and detail views. |
| `lg` | Complex forms, reports. |
| `fullscreen` | Mobile-optimized full-screen overlays. |

### Badge / StatusBadge Variants

| Variant | Color | Use Case |
|---|---|---|
| `success` | Green | Confirmed, Active, Onboarded |
| `warning` | Amber | Missed, Pending |
| `danger` | Red | Cancelled, Disabled |
| `info` | Blue | Informational statuses |
| `neutral` | Grey | Inactive, Unknown |

### Alert Variants

| Variant | Use Case |
|---|---|
| `success` | Booking confirmed, action completed |
| `warning` | Shuttle almost full, departure approaching |
| `danger` | Booking failed, validation error |
| `info` | General informational messages |

---

## 8. Component Naming Convention

| Item | Convention | Example |
|---|---|---|
| React Component | PascalCase | `BookingCard`, `StatusBadge`, `ShuttleScheduleCard` |
| Component Folder | PascalCase | `BookingCard/`, `StatusBadge/` |
| Component File | PascalCase.jsx | `BookingCard.jsx`, `Button.jsx` |
| SCSS File | PascalCase.scss | `BookingCard.scss`, `Button.scss` |
| Props | camelCase | `bookingStatus`, `shuttleType`, `isVisible` |
| Event Handlers | camelCase, `on` prefix | `onClick`, `onChange`, `onCancel` |
| Custom Hooks | camelCase, `use` prefix | `useBookings`, `useShuttles`, `useAuth` |
| Constants | UPPER_SNAKE_CASE | `BOOKING_STATUS`, `SHUTTLE_TYPE` |
| Utility Functions | camelCase | `formatDate`, `calculateAvailability` |

### BEM CSS Naming

```
Block:    .booking-card
Element:  .booking-card__header
          .booking-card__title
          .booking-card__status
          .booking-card__footer
Modifier: .booking-card--confirmed
          .booking-card--cancelled
          .booking-card--interactive
```

```
Block:    .button
Element:  .button__icon
          .button__label
          .button__spinner
Modifier: .button--primary
          .button--loading
          .button--sm
          .button--full-width
```

---

## 9. Accessibility Standards

Every component must meet the following accessibility requirements.

| Requirement | Implementation |
|---|---|
| Keyboard Navigation | All interactive components are reachable via `Tab`. Actions are triggered via `Enter` or `Space`. Modals trap focus within their boundary. |
| ARIA Labels | Buttons without visible text use `aria-label`. Form inputs are associated with labels via `htmlFor`/`id`. |
| Focus Management | Modals and Drawers move focus to the first interactive element on open. Focus returns to the trigger element on close. |
| Semantic HTML | `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>` for structure. No `<div>` used as a button. |
| Color Contrast | All text meets WCAG 2.2 AA contrast ratios: 4.5:1 for normal text, 3:1 for large text. Status colors are never the only indicator — icons and text are always included. |
| Screen Reader Support | Dynamic content changes (toasts, status updates, loading states) use `aria-live` regions. |
| Error Announcements | Form validation errors use `role="alert"` to be announced immediately by screen readers. |
| Touch Targets | All interactive elements have a minimum touch target of 44×44px on mobile. |

---

## 10. Performance Guidelines

| Guideline | Detail |
|---|---|
| Avoid Unnecessary Renders | Presentational components are pure — same props always produce the same output. |
| Memoize Where Required | Use `React.memo` for list items rendered in large collections (passenger lists, booking history). |
| Lazy Load Large Components | `DataGrid`, `Reports`, and `AdminDashboard` are loaded with `React.lazy` and `Suspense`. |
| Presentation Only | Reusable components never call APIs, access context, or manage application state. They render what they receive. |
| Avoid Duplicated UI Logic | If the same rendering logic appears in two components, extract it into a shared component or utility. |
| Stable References | Pass stable function references via `useCallback` to components that use `React.memo` to prevent unnecessary re-renders. |
| Skeleton Over Spinner | For content-heavy components (tables, card lists), use `SkeletonLoader` instead of a spinner to reduce perceived loading time. |

---

## 11. Future Components

The following components are planned for future phases and should be considered during architecture decisions to avoid rework.

| Component | Phase | Description |
|---|---|---|
| `QRScanner` | Phase 9 | Camera-based QR code scanner for driver boarding confirmation. Uses device camera API. |
| `LiveShuttleMap` | Phase 9 | Embedded map component showing real-time shuttle GPS location. Integrates with Google Maps or Leaflet. |
| `NotificationCenter` | Phase 9 | Slide-in panel showing all notifications with read/unread state and action links. |
| `WaitingListCard` | Phase 9 | Displays an employee's position on the waiting list for a full shuttle. |
| `RouteTimeline` | Future | Visual multi-stop route timeline for shuttles with multiple stops. |
| `ThemeSwitcher` | Phase 8 | Toggle component for switching between light and dark themes. Persists preference. |
| `LanguageSwitcher` | Future | Dropdown for selecting application language. Integrates with i18n system. |

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
