# 08 - Folder Structure

## Purpose

A well-structured folder architecture is essential for building scalable, maintainable, and enterprise-grade React applications. This document defines the recommended folder structure for the Shuttle Booking System.

### Objectives

* Improve maintainability
* Support scalability
* Enforce separation of concerns
* Encourage feature-based organization
* Maximize code reusability
* Simplify onboarding for new developers
* Prepare for future React Native migration
* Prepare for backend integration

---

# Project Structure

```text
src/
│
├── api/
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── logos/
│
├── components/
│   ├── common/
│   ├── shuttle/
│   └── shared/
│
├── config/
├── constants/
├── contexts/
├── data/
├── hooks/
├── layout/
├── pages/
├── routes/
├── services/
├── store/
├── styles/
├── types/
├── utils/
│
├── App.jsx
└── main.jsx
```

## Folder Responsibilities

### `api/`

Responsible for API configuration and HTTP communication.

**Contents**

* `axios.js`
* `api-endpoints.js`
* `interceptors.js`

**Responsibilities**

* Configure Axios
* Base URL
* Authentication headers
* Request/Response interceptors
* Global error handling

---

### `assets/`

Stores all static assets used by the application.

#### Structure

```text
assets/
├── fonts/
├── icons/
├── images/
└── logos/
```

#### Responsibilities

* Images
* SVG icons
* Company logos
* Fonts

---

### `components/`

Contains reusable UI components.

```text
components/
├── common/
├── shuttle/
└── shared/
```

#### `common/`

Reusable across the entire application.

Examples:

* Button
* Input
* Card
* Modal
* Badge
* Tooltip
* Spinner
* Table
* Pagination

> Continue the document in the same format for the remaining sections.
