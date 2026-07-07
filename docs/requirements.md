# Shuttle Booking System — Requirements

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Solution](#3-solution)
4. [Objectives](#4-objectives)
5. [User Roles](#5-user-roles)
6. [Shuttle Information](#6-shuttle-information)
7. [Office Branches](#7-office-branches)
8. [Functional Requirements](#8-functional-requirements)
   - 8.1 [Employee Features](#81-employee-features)
   - 8.2 [Driver Features](#82-driver-features)
   - 8.3 [Admin Features](#83-admin-features)
9. [Non-Functional Requirements](#9-non-functional-requirements)
10. [Technology Stack](#10-technology-stack)
11. [Future Scope](#11-future-scope)

---

## 1. Project Overview

The Shuttle Booking System is a web-based application that enables employees of an organization to reserve seats on company-operated shuttle services. The system manages morning pick-up shuttles from a common metro station and evening drop-off shuttles from individual office branches.

The application provides a transparent, first-come-first-served seat reservation experience for employees, a real-time passenger management view for drivers, and full operational control for administrators. It is designed as a learning project and serves as the foundation for a future cross-platform mobile application built with React Native.

---

## 2. Problem Statement

The current shuttle management process is entirely manual and lacks transparency, leading to operational inefficiencies and employee dissatisfaction.

| Pain Point | Description |
|---|---|
| Physical token register | Security personnel maintained a handwritten notebook to record employee names for shuttle seats. |
| Manual queue management | Security staff were responsible for managing boarding order without any automated support. |
| Seat fairness issues | Employees who arrived later were able to occupy seats ahead of employees who had registered earlier, creating an unfair boarding experience. |
| No visibility | Employees had no way to confirm their seat reservation or check shuttle availability in advance. |
| Administrative overhead | Management had no reporting or occupancy data, making it impossible to optimize shuttle capacity or schedules. |
| No digital record | There was no historical data on bookings, cancellations, or shuttle utilization. |

Management has identified the need to eliminate manual processes and replace them with a digital, self-service booking system.

---

## 3. Solution

The Shuttle Booking System replaces the manual token register with a digital platform that enforces a transparent, time-stamped, first-come-first-served booking model.

- Employees log in and reserve seats in advance through a self-service interface, eliminating the need for physical queues.
- Seat availability is displayed in real time, preventing overbooking and ensuring fairness.
- Employees confirm their boarding by clicking an **Onboard** action when entering the shuttle, providing drivers with an accurate live passenger count.
- Drivers have a dedicated view to monitor booked, onboarded, and pending passengers for each trip.
- Administrators have full control over shuttle configuration, scheduling, branch assignment, and reporting.
- All booking data is persisted digitally, enabling historical reporting and capacity planning.

---

## 4. Objectives

- Eliminate the manual, paper-based seat reservation process.
- Provide employees with a self-service interface to view, book, and cancel shuttle seats.
- Enforce a fair, time-stamped booking order to prevent queue jumping.
- Give drivers real-time visibility into passenger status for each trip.
- Give administrators complete control over shuttle schedules, capacity, and branch configuration.
- Maintain a digital record of all bookings for reporting and auditing purposes.
- Build a scalable, component-based frontend architecture that supports a future React Native mobile application.
- Apply Design Token architecture and SCSS to establish a consistent, maintainable design system.

---

## 5. User Roles

### 5.1 Employee

The primary end user of the system. Employees interact with the application to manage their own shuttle reservations.

**Responsibilities:**
- Log in to the system using their credentials.
- Browse available morning and evening shuttles.
- Reserve a seat on a shuttle of their choice.
- Cancel an existing reservation when plans change.
- View their current booking status and upcoming reservations.
- View their full booking history.
- Click the **Onboard** button when physically boarding the shuttle to confirm their presence.
- Receive a booking confirmation upon successful reservation.

---

### 5.2 Admin

The operational manager of the shuttle system. Admins configure and monitor all aspects of the service.

**Responsibilities:**
- Create, update, and delete shuttle records.
- Configure shuttle timings and schedules.
- Configure seat capacity per shuttle.
- Configure and manage office branches.
- View all bookings across employees, shuttles, and branches.
- Monitor shuttle occupancy in real time.
- Generate and view operational reports.

---

### 5.3 Driver

The shuttle operator. Drivers use the system to manage their trip and track passenger boarding.

**Responsibilities:**
- View the list of passengers booked for their assigned shuttle trip.
- Monitor the real-time onboard count as employees confirm boarding.
- Track how many employees have boarded versus how many are still pending.
- View the list of pending passengers who have not yet boarded.

---

## 6. Shuttle Information

### 6.1 Morning Shuttles

Morning shuttles operate as a pick-up service from a single common origin point.

| Attribute | Detail |
|---|---|
| Origin | Raidurg Metro Station |
| First Departure | 9:00 AM |
| Last Departure | 11:30 AM |
| Frequency | Every 15 minutes |
| Seat Capacity | 12 seats per shuttle |
| Branch Specific | No — open to all employees regardless of branch |

**Morning shuttle departure times:** 9:00, 9:15, 9:30, 9:45, 10:00, 10:15, 10:30, 10:45, 11:00, 11:15, 11:30 AM

---

### 6.2 Evening Shuttles

Evening shuttles operate as a drop-off service from individual office branches.

| Attribute | Detail |
|---|---|
| Origin | Office branch (branch-specific) |
| First Departure | 6:30 PM |
| Last Departure | 9:00 PM |
| Frequency | Every 15 minutes |
| Seat Capacity | 12 seats per shuttle |
| Branch Specific | Yes — each shuttle belongs to a specific branch |

**Evening shuttle departure times:** 6:30, 6:45, 7:00, 7:15, 7:30, 7:45, 8:00, 8:15, 8:30, 8:45, 9:00 PM

---

## 7. Office Branches

The organization operates three office branches. Evening shuttles are assigned to individual branches. Morning shuttles are not branch-specific.

| Branch Name | Evening Shuttles |
|---|---|
| VAM Towers | Yes |
| Mantri | Yes |
| Palnadu | Yes |

**Rules:**
- An employee booking an evening shuttle must select the shuttle departing from their branch.
- Morning shuttles originate from Raidurg Metro and are available to employees of all branches.

---

## 8. Functional Requirements

### 8.1 Employee Features

| # | Feature | Description |
|---|---|---|
| EF-01 | Login | Employee authenticates using their credentials to access the system. |
| EF-02 | View Available Shuttles | Employee can browse morning and evening shuttles with real-time seat availability. |
| EF-03 | Reserve a Seat | Employee can book a seat on an available shuttle. Booking is time-stamped and first-come-first-served. |
| EF-04 | Cancel Reservation | Employee can cancel an existing booking before the shuttle departs. |
| EF-05 | View Booking History | Employee can view a list of all past bookings. |
| EF-06 | View Booking Status | Employee can view the current status of an active reservation (e.g., Confirmed, Onboarded, Cancelled). |
| EF-07 | Onboard Action | Employee clicks an **Onboard** button when physically entering the shuttle to confirm boarding. |
| EF-08 | Booking Confirmation | Employee receives a confirmation upon successful seat reservation. |

---

### 8.2 Driver Features

| # | Feature | Description |
|---|---|---|
| DF-01 | View Booked Passengers | Driver can see the full list of employees booked for their assigned trip. |
| DF-02 | View Onboard Count | Driver can see how many employees have confirmed boarding in real time. |
| DF-03 | View Pending Passengers | Driver can see the list of employees who are booked but have not yet boarded. |
| DF-04 | Boarding Progress | Driver has a clear view of boarded vs. total booked count for the trip. |

---

### 8.3 Admin Features

| # | Feature | Description |
|---|---|---|
| AF-01 | Create Shuttle | Admin can add a new shuttle with timing, capacity, and branch assignment. |
| AF-02 | Update Shuttle | Admin can modify shuttle details including timing and seat capacity. |
| AF-03 | Delete Shuttle | Admin can remove a shuttle from the system. |
| AF-04 | Configure Shuttle Timings | Admin can set or update departure times for morning and evening shuttles. |
| AF-05 | Configure Seat Capacity | Admin can set the number of available seats per shuttle. |
| AF-06 | Configure Office Branches | Admin can add, update, or remove office branch records. |
| AF-07 | View Bookings | Admin can view all bookings across all employees, shuttles, and branches. |
| AF-08 | View Occupancy | Admin can monitor real-time seat occupancy per shuttle and per branch. |
| AF-09 | View Reports | Admin can access operational reports on bookings, cancellations, and utilization. |

---

## 9. Non-Functional Requirements

| # | Requirement | Description |
|---|---|---|
| NFR-01 | Responsive Design | The application must render correctly across desktop, tablet, and mobile screen sizes. |
| NFR-02 | Accessibility | UI components must follow WCAG 2.1 AA accessibility standards including keyboard navigation and ARIA attributes. |
| NFR-03 | Performance | Pages must load and respond quickly. UI interactions must feel immediate with no perceptible lag. |
| NFR-04 | Mobile Friendly | Layouts and interactions must be optimized for touch-based mobile usage in preparation for the React Native port. |
| NFR-05 | Clean UI | The interface must be visually clean, uncluttered, and intuitive for non-technical users. |
| NFR-06 | Reusable Components | All UI elements must be built as self-contained, reusable React components. |
| NFR-07 | Design Token Architecture | All design decisions (colors, spacing, typography, border radius, shadows) must be expressed as design tokens using CSS custom properties. |
| NFR-08 | SCSS | Styles must be authored in SCSS, consuming design tokens and following a consistent naming convention. |
| NFR-09 | Component-Based Architecture | The application must follow a strict component-based architecture with clear separation of concerns between UI, state, and data layers. |

---

## 10. Technology Stack

### 10.1 Current Stack

| Layer | Technology | Purpose |
|---|---|---|
| UI Framework | React 19 | Component-based user interface |
| Build Tool | Vite | Fast development server and production bundler |
| Styling | SCSS | Structured, maintainable stylesheet authoring |
| Design Tokens | CSS Custom Properties | Centralized design decisions consumed by SCSS |
| Mock API | JSON Server | Simulates a REST API for development without a real backend |
| Routing | React Router | Client-side navigation and route management |

### 10.2 Planned Additions

A production-grade backend and authentication layer will be integrated in a future phase. The frontend architecture is designed to be backend-agnostic to support this transition without significant refactoring.

---

## 11. Future Scope

| Enhancement | Description |
|---|---|
| React Native Mobile App | Port the web application to a cross-platform mobile app using React Native, sharing business logic and design tokens. |
| QR Code Boarding | Generate a unique QR code per booking. Drivers scan the code to confirm boarding, replacing the manual Onboard button. |
| Push Notifications | Send real-time push notifications to employees for booking confirmations, reminders, and shuttle departure alerts. |
| Live Shuttle Tracking | Integrate GPS tracking to display the real-time location of shuttles on a map for employees. |
| Waiting List | Automatically add employees to a waiting list when a shuttle is full and notify them if a seat becomes available due to a cancellation. |
| Multiple Routes | Support configurable shuttle routes with multiple stops beyond the current single-origin model. |
| Authentication Integration | Integrate with an enterprise identity provider (e.g., Azure AD, Okta) for SSO-based login. |

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
