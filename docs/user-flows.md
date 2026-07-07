# Shuttle Booking System — User Flows

---

## Table of Contents

1. [Overview](#1-overview)
2. [Employee Booking Flow](#2-employee-booking-flow)
3. [Employee Cancellation Flow](#3-employee-cancellation-flow)
4. [Employee Onboarding Flow](#4-employee-onboarding-flow)
5. [Driver Flow](#5-driver-flow)
6. [Admin — Create Shuttle Flow](#6-admin--create-shuttle-flow)
7. [Admin — Edit Shuttle Flow](#7-admin--edit-shuttle-flow)
8. [Admin — Reports Flow](#8-admin--reports-flow)
9. [Error Flows](#9-error-flows)
10. [Authentication Guard Flow](#10-authentication-guard-flow)
11. [Booking Status Lifecycle](#11-booking-status-lifecycle)
12. [Future Flows](#12-future-flows)

---

## 1. Overview

This document describes every user journey within the Shuttle Booking System. Each flow is presented as a Mermaid diagram for visual clarity, followed by a written step-by-step explanation that serves as the authoritative description for UI design and development.

Flows are organized by role:

| Role | Flows Covered |
|---|---|
| Employee | Booking, Cancellation, Onboarding |
| Driver | Trip Management, Boarding Monitoring |
| Admin | Create Shuttle, Edit Shuttle, Reports |
| System | Authentication Guard, Booking Status Lifecycle |
| Future | Waiting List, QR Code, Notifications, Tracking |

**Business rule references** are cited inline (e.g., `BR-01`, `OR-03`) and map directly to `business-rules.md`.

---

## 2. Employee Booking Flow

### 2.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Login Screen/]
    B --> C{Credentials Valid?}
    C -- No --> D[Show Error Message]
    D --> B
    C -- Yes --> E[/Employee Dashboard/]
    E --> F{Select Shuttle Type}
    F -- Morning --> G[/Morning Shuttles\nRaidurg Metro/]
    F -- Evening --> H{Branch Assigned?}
    H -- No --> I[Show Branch Error]
    H -- Yes --> J[/Evening Shuttles\nBranch-Specific/]
    G --> K[/Shuttle List with\nSeat Availability/]
    J --> K
    K --> L{Select a Shuttle}
    L --> M{Seats Available?}
    M -- No --> N[Show Seats Full Message]
    N --> K
    M -- Yes --> O{Already Booked\nThis Trip?}
    O -- Yes --> P[Show Duplicate\nBooking Error]
    P --> K
    O -- No --> Q[/Seat Reservation\nConfirmation Screen/]
    Q --> R{Confirm Booking?}
    R -- Cancel --> K
    R -- Confirm --> S[Reserve Seat\nTimestamp Recorded]
    S --> T[/Booking Confirmation\nScreen/]
    T --> U[/Employee Dashboard\nwith Active Booking/]
    U --> V([End])
```

### 2.2 Step-by-Step Description

**Step 1 — Login**
The employee navigates to the application and is presented with the Login screen. They enter their credentials and submit. If credentials are invalid, an error message is displayed and the employee is prompted to retry. `ER-01`

**Step 2 — Dashboard**
On successful authentication, the employee lands on the Dashboard. The dashboard displays their active bookings, upcoming trips, and a prompt to book a new shuttle.

**Step 3 — Select Shuttle Type**
The employee selects whether they want a Morning or Evening shuttle.

- Morning shuttles originate from Raidurg Metro and are available to all employees regardless of branch. `SR-M-02`
- Evening shuttles are branch-specific. If the employee's branch is not configured, an error is shown. `SR-E-02`, `BCR-03`

**Step 4 — View Shuttle List**
The system displays available shuttles with real-time seat availability. Disabled shuttles are not shown. `SR-G-05`

**Step 5 — Select a Shuttle**
The employee selects a shuttle from the list.

**Step 6 — Seat Availability Check**
The system checks if seats are available.
- If full → show "Seats Full" message and return to the shuttle list. `VR-01`
- If available → proceed.

**Step 7 — Duplicate Booking Check**
The system checks if the employee already has an active booking for this trip.
- If duplicate → show "Already Booked" error. `VR-02`, `BR-04`
- If no duplicate → proceed to confirmation.

**Step 8 — Reservation Confirmation Screen**
The employee is shown a summary of the selected shuttle (route, time, branch, seat count) and asked to confirm.

**Step 9 — Seat Reserved**
On confirmation, the seat is reserved with a timestamp. Booking status is set to `Confirmed`. `BR-01`, `BR-09`

**Step 10 — Booking Confirmation**
The employee is shown a Booking Confirmation screen with trip details. `BR-08`, `EF-08`

**Step 11 — Return to Dashboard**
The employee is returned to the Dashboard where the active booking is now visible.

---

## 3. Employee Cancellation Flow

### 3.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Employee Dashboard/]
    B --> C[/My Bookings/]
    C --> D[Select Active Booking]
    D --> E{Shuttle Departed?}
    E -- Yes --> F[Show Cannot Cancel\nAfter Departure Error]
    F --> C
    E -- No --> G[/Cancellation\nConfirmation Screen/]
    G --> H{Confirm Cancellation?}
    H -- No --> C
    H -- Yes --> I[Cancel Booking\nStatus → Cancelled]
    I --> J[Seat Released\nImmediately]
    J --> K[/Cancellation\nConfirmation Message/]
    K --> L[/My Bookings\nUpdated List/]
    L --> M([End])
```

### 3.2 Step-by-Step Description

**Step 1 — My Bookings**
The employee navigates to My Bookings from the Dashboard. All active and past bookings are listed with their current status.

**Step 2 — Select Booking**
The employee selects the booking they wish to cancel.

**Step 3 — Departure Time Check**
The system checks whether the shuttle has already departed.
- If departed → show "Cannot cancel after departure" error and return to My Bookings. `BR-07`, `VR-04`
- If not departed → proceed to cancellation confirmation.

**Step 4 — Cancellation Confirmation Screen**
The employee is shown the booking details and asked to confirm the cancellation.

**Step 5 — Cancellation Confirmed**
On confirmation, the booking status is updated to `Cancelled`. `BR-09`

**Step 6 — Seat Released**
The cancelled seat is immediately made available for other employees to book. `BR-06`

**Step 7 — Confirmation Message**
The employee is shown a cancellation confirmation message.

**Step 8 — Updated Booking List**
The employee is returned to My Bookings with the updated status reflected.

---

## 4. Employee Onboarding Flow

### 4.1 Diagram

```mermaid
flowchart TD
    A([Employee Arrives\nat Shuttle]) --> B[/Open Active Booking\nin App/]
    B --> C{Booking Status\nConfirmed?}
    C -- No --> D[Show Booking\nRequired Error]
    D --> E([End])
    C -- Yes --> F{Shuttle\nDeparted?}
    F -- Yes --> G[Show Onboard\nWindow Closed Error]
    G --> H[Booking Marked\nas Missed]
    H --> E
    F -- No --> I{Already\nOnboarded?}
    I -- Yes --> J[Show Already\nOnboarded Message]
    J --> E
    I -- No --> K[Employee Clicks\nOnboard Button]
    K --> L[Booking Status\n→ Onboarded]
    L --> M[Driver Onboard\nCount Updates]
    M --> N[/Onboard\nConfirmation Screen/]
    N --> O([Trip Completed])
```

### 4.2 Step-by-Step Description

**Step 1 — Employee Arrives at Shuttle**
The employee physically arrives at the shuttle pickup point and opens their active booking in the application.

**Step 2 — Booking Status Check**
The system verifies the employee holds a `Confirmed` booking for the current trip.
- If no confirmed booking → show "Booking Required" error. `VR-05`, `OR-02`

**Step 3 — Departure Time Check**
The system checks whether the shuttle has already departed.
- If departed → the Onboard button is disabled. The booking is marked as `Missed`. `OR-03`, `BR-10`

**Step 4 — Already Onboarded Check**
The system checks whether the employee has already clicked Onboard.
- If already onboarded → show "Already Onboarded" message. `OR-04`

**Step 5 — Employee Clicks Onboard**
The employee taps the Onboard button. `EF-07`, `OR-01`

**Step 6 — Status Updated**
The booking status transitions permanently to `Onboarded`. This action cannot be reversed. `OR-04`

**Step 7 — Driver View Updated**
The driver's onboard count increments in real time. `OR-05`, `DF-02`

**Step 8 — Onboard Confirmation**
The employee sees a confirmation that they have successfully boarded.

---

## 5. Driver Flow

### 5.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Login Screen/]
    B --> C{Credentials Valid?}
    C -- No --> D[Show Error]
    D --> B
    C -- Yes --> E[/Driver Dashboard/]
    E --> F[/Today's Assigned\nShuttle Trip/]
    F --> G[/Full Passenger\nList — Booked/]
    G --> H{Boarding\nIn Progress?}
    H -- No --> H
    H -- Yes --> I[Employees Click\nOnboard in App]
    I --> J[/Onboard Count\nUpdates in Real Time/]
    J --> K[/Pending Passengers\nList Updates/]
    K --> L{All Passengers\nBoarded or\nDeparture Time?}
    L -- No --> I
    L -- Yes --> M[/Final Boarding\nSummary/]
    M --> N[Shuttle Departs]
    N --> O([Trip Completed])
```

### 5.2 Step-by-Step Description

**Step 1 — Login**
The driver logs in with their credentials. On success, they are taken to the Driver Dashboard.

**Step 2 — Today's Shuttle**
The Driver Dashboard displays the driver's assigned shuttle trip for the day — route, departure time, branch (if evening), and total seat capacity. `DR-04`

**Step 3 — Passenger List**
The driver views the full list of employees who have confirmed bookings for the trip. `DR-01`, `DF-01`

**Step 4 — Boarding Begins**
As employees arrive and click Onboard in their app, the driver's view updates in real time.

**Step 5 — Onboard Count**
The driver can see a live count of how many employees have boarded versus the total booked. `DR-02`, `DF-02`, `DF-04`

**Step 6 — Pending Passengers**
The driver can view the list of employees who are booked but have not yet clicked Onboard. `DR-03`, `DF-03`

**Step 7 — Departure Decision**
At departure time, the driver reviews the final boarding summary. Employees who have not boarded are automatically marked as `Missed`. `BR-10`

**Step 8 — Trip Completed**
The shuttle departs. The trip is recorded as complete.

> **Driver Constraint:** Drivers have a read-only view. They cannot modify bookings, cancel reservations, or access admin configuration. `DR-05`

---

## 6. Admin — Create Shuttle Flow

### 6.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Admin Login/]
    B --> C{Credentials Valid?}
    C -- No --> D[Show Error]
    D --> B
    C -- Yes --> E[/Admin Dashboard/]
    E --> F[/Manage Shuttles/]
    F --> G[Click Create Shuttle]
    G --> H[/Create Shuttle Form/]
    H --> I{Select Shuttle Type}
    I -- Morning --> J[Set Departure Time\nRaidurg Metro Origin]
    I -- Evening --> K[Select Branch\nSet Departure Time]
    J --> L[Set Seat Capacity\nDefault: 12]
    K --> L
    L --> M{Validate Form}
    M -- Invalid --> N[Show Validation Errors]
    N --> H
    M -- Valid --> O{Confirm & Publish?}
    O -- Cancel --> F
    O -- Publish --> P[Shuttle Created\nand Published]
    P --> Q[/Shuttle List\nUpdated/]
    Q --> R([End])
```

### 6.2 Step-by-Step Description

**Step 1 — Admin Login**
The admin authenticates and lands on the Admin Dashboard.

**Step 2 — Manage Shuttles**
The admin navigates to the Manage Shuttles section, which lists all existing shuttles with their status, type, timing, and branch.

**Step 3 — Create Shuttle**
The admin clicks "Create Shuttle" to open the creation form.

**Step 4 — Select Shuttle Type**
The admin selects Morning or Evening.
- Morning → origin is automatically set to Raidurg Metro. No branch assignment required. `SR-M-01`, `BCR-04`
- Evening → admin must select a branch from the configured branch list. `SR-E-02`, `BCR-02`

**Step 5 — Set Departure Time**
The admin sets the departure time. Times must fall within the allowed morning (9:00 AM–11:30 AM) or evening (6:30 PM–9:00 PM) windows. `SR-M-03`, `SR-E-04`

**Step 6 — Set Seat Capacity**
The admin sets the seat capacity. The default is 12. `SR-G-03`, `AR-06`

**Step 7 — Form Validation**
The system validates all fields. Errors are shown inline if any field is invalid.

**Step 8 — Publish**
On confirmation, the shuttle is created and immediately available for employee booking.

**Step 9 — Shuttle List Updated**
The admin is returned to the Manage Shuttles list with the new shuttle visible.

---

## 7. Admin — Edit Shuttle Flow

### 7.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Admin Dashboard/]
    B --> C[/Manage Shuttles/]
    C --> D[Select Shuttle\nto Edit]
    D --> E[/Edit Shuttle Form\nPre-filled/]
    E --> F{What to Edit?}
    F -- Timing --> G[Update Departure Time]
    F -- Capacity --> H{New Capacity ≥\nCurrent Bookings?}
    H -- No --> I[Show Capacity\nConflict Error]
    I --> E
    H -- Yes --> J[Update Capacity]
    F -- Branch --> K[Update Branch\nEvening Only]
    F -- Disable --> L[Set Status\nto Disabled]
    G --> M{Save Changes?}
    J --> M
    K --> M
    L --> M
    M -- Cancel --> C
    M -- Save --> N[Changes Saved]
    N --> O[/Shuttle List\nUpdated/]
    O --> P([End])
```

### 7.2 Step-by-Step Description

**Step 1 — Select Shuttle**
The admin selects a shuttle from the Manage Shuttles list to edit.

**Step 2 — Edit Form**
The edit form opens pre-filled with the shuttle's current values.

**Step 3 — Edit Timing**
The admin can update the departure time. `AR-05`

**Step 4 — Edit Capacity**
The admin can update seat capacity. The system checks that the new capacity is not less than the current number of confirmed bookings. If it is, the save is blocked with an error showing the current booking count. `AR-06`, `VR-07`

**Step 5 — Edit Branch**
For evening shuttles, the admin can reassign the shuttle to a different branch. `AR-02`

**Step 6 — Disable Shuttle**
The admin can disable the shuttle. Disabled shuttles are hidden from employees but retain all historical booking data. `AR-04`, `SR-G-04`

**Step 7 — Save**
Changes are saved and the admin is returned to the updated shuttle list.

---

## 8. Admin — Reports Flow

### 8.1 Diagram

```mermaid
flowchart TD
    A([Start]) --> B[/Admin Dashboard/]
    B --> C[/Reports Section/]
    C --> D{Select Report Type}
    D -- Daily Bookings --> E[/Daily Bookings Report\nFiltered by Date/]
    D -- Occupancy --> F[/Occupancy Report\nper Shuttle & Branch/]
    D -- Boarded Employees --> G[/Boarded vs Missed\nReport/]
    E --> H{Apply Filters?}
    F --> H
    G --> H
    H -- Date / Branch / Shuttle --> I[/Filtered Report View/]
    H -- No Filter --> J[/Default Report View/]
    I --> K{Export?}
    J --> K
    K -- Yes --> L[Export Report]
    K -- No --> C
    L --> M([End])
```

### 8.2 Step-by-Step Description

**Step 1 — Reports Section**
The admin navigates to the Reports section from the Admin Dashboard.

**Step 2 — Select Report Type**
Three report types are available:

| Report | Description |
|---|---|
| Daily Bookings | Total bookings per day, filterable by date range. |
| Occupancy | Seat occupancy per shuttle and per branch. |
| Boarded Employees | Count of `Onboarded` vs `Missed` per trip. |

**Step 3 — Apply Filters**
The admin can filter reports by date, branch, or specific shuttle. `AR-10`

**Step 4 — View Report**
The filtered report is displayed in a tabular or summary format.

**Step 5 — Export**
The admin can export the report. `AR-10`

---

## 9. Error Flows

### 9.1 Diagram

```mermaid
flowchart TD
    subgraph E1 [Full Capacity]
        A1[Employee Selects\nFull Shuttle] --> B1[System Checks\nSeat Count]
        B1 --> C1[Seats = 0]
        C1 --> D1[/Show: This shuttle\nis fully booked/]
        D1 --> E1A[Return to\nShuttle List]
    end

    subgraph E2 [Duplicate Booking]
        A2[Employee Attempts\nto Book Same Trip] --> B2[System Checks\nExisting Bookings]
        B2 --> C2[Active Booking Found]
        C2 --> D2[/Show: You already\nhave a booking\nfor this trip/]
        D2 --> E2A[Return to\nShuttle List]
    end

    subgraph E3 [Invalid Onboard]
        A3[Employee Clicks\nOnboard] --> B3{Check Conditions}
        B3 -- No Booking --> C3[/Show: No confirmed\nbooking found/]
        B3 -- After Departure --> D3[/Show: Boarding\nwindow has closed/]
        B3 -- Already Onboarded --> E3A[/Show: Already\nmarked as onboarded/]
    end

    subgraph E4 [Unauthenticated Access]
        A4[User Accesses\nProtected Route] --> B4[No Valid Session]
        B4 --> C4[Redirect to\nLogin Screen]
    end
```

### 9.2 Error Reference Table

| Error ID | Trigger | User-Facing Message | Business Rule |
|---|---|---|---|
| ERR-01 | Shuttle is at full capacity | "This shuttle is fully booked. Please select another time." | `VR-01`, `BR-03` |
| ERR-02 | Employee already has a booking for this trip | "You already have an active booking for this shuttle trip." | `VR-02`, `BR-04` |
| ERR-03 | Employee clicks Onboard without a confirmed booking | "No confirmed booking found for this trip." | `VR-05`, `OR-02` |
| ERR-04 | Employee clicks Onboard after shuttle has departed | "The boarding window for this trip has closed." | `VR-05`, `OR-03` |
| ERR-05 | Employee clicks Onboard after already onboarding | "You have already been marked as onboarded for this trip." | `OR-04` |
| ERR-06 | Employee attempts to cancel after departure | "Cancellations are not permitted after the shuttle has departed." | `VR-04`, `BR-07` |
| ERR-07 | Employee books evening shuttle from wrong branch | "This shuttle is not available for your branch." | `VR-06`, `BCR-03` |
| ERR-08 | Unauthenticated access to protected route | Redirect to Login — no message shown | `VR-10` |
| ERR-09 | Admin reduces capacity below booking count | "Cannot reduce capacity. {n} seats are currently confirmed." | `VR-07`, `AR-06` |
| ERR-10 | Admin deletes branch with active bookings | "This branch has active shuttles or bookings and cannot be deleted." | `VR-08`, `BCR-05` |

---

## 10. Authentication Guard Flow

### 10.1 Diagram

```mermaid
flowchart TD
    A([User Navigates\nto Any Route]) --> B{Session\nValid?}
    B -- No --> C[Redirect to\n/login]
    C --> D[/Login Screen/]
    D --> E{Credentials\nValid?}
    E -- No --> F[Show Error]
    F --> D
    E -- Yes --> G{Determine\nUser Role}
    G -- Employee --> H[Redirect to\n/employee/dashboard]
    G -- Driver --> I[Redirect to\n/driver/dashboard]
    G -- Admin --> J[Redirect to\n/admin/dashboard]
    B -- Yes --> K{Role Matches\nRequested Route?}
    K -- No --> L[Redirect to\nRole Home]
    K -- Yes --> M[/Render Requested\nRoute/]
```

### 10.2 Description

Every route in the application is protected. On any navigation attempt:

1. The system checks for a valid session. If none exists, the user is redirected to `/login`. `VR-10`
2. On successful login, the user is redirected to their role-specific dashboard.
3. If an authenticated user attempts to access a route outside their role (e.g., an employee accessing `/admin`), they are redirected to their own home route.

| Role | Home Route |
|---|---|
| Employee | `/employee/dashboard` |
| Driver | `/driver/dashboard` |
| Admin | `/admin/dashboard` |

---

## 11. Booking Status Lifecycle

### 11.1 Diagram

```mermaid
stateDiagram-v2
    [*] --> Confirmed : Employee reserves seat
    Confirmed --> Cancelled : Employee cancels\nbefore departure
    Confirmed --> Onboarded : Employee clicks\nOnboard before departure
    Confirmed --> Missed : Shuttle departs\nwithout Onboard action
    Cancelled --> [*]
    Onboarded --> [*]
    Missed --> [*]
```

### 11.2 State Descriptions

| Status | Description | Triggered By |
|---|---|---|
| `Confirmed` | Seat is reserved. Employee is expected to board. | Successful seat reservation. `BR-09` |
| `Cancelled` | Employee cancelled before departure. Seat is released. | Employee cancellation action. `BR-05`, `BR-06` |
| `Onboarded` | Employee physically boarded and confirmed in app. | Employee clicks Onboard. `OR-01`, `OR-04` |
| `Missed` | Shuttle departed without the employee boarding. | System marks on departure if status is still `Confirmed`. `BR-10`, `OR-07` |

**Transition Rules:**
- `Confirmed → Cancelled` is only allowed before departure. `BR-07`
- `Confirmed → Onboarded` is only allowed before departure. `OR-03`
- `Confirmed → Missed` is a system-triggered transition at departure time. `BR-10`
- `Onboarded`, `Cancelled`, and `Missed` are terminal states — no further transitions are permitted.

---

## 12. Future Flows

The following flows are not in scope for the initial release. They are documented here to inform architecture decisions and prevent rework.

### 12.1 Waiting List Flow

```mermaid
flowchart TD
    A[Employee Selects\nFull Shuttle] --> B[/Show: Shuttle Full\nJoin Waiting List?/]
    B --> C{Employee Joins\nWaiting List?}
    C -- No --> D[Return to\nShuttle List]
    C -- Yes --> E[Added to\nWaiting List]
    E --> F{Another Employee\nCancels Booking?}
    F -- Yes --> G[First in Waiting List\nAuto-Promoted]
    G --> H[Booking Status\n→ Confirmed]
    H --> I[Push Notification\nSent to Employee]
    I --> J([Employee Proceeds\nto Board])
```

**Description:** When a shuttle is full, employees may join a waiting list. If a confirmed booking is cancelled, the first employee on the waiting list is automatically promoted to `Confirmed` and notified. `FBR-01`

---

### 12.2 QR Code Boarding Flow

```mermaid
flowchart TD
    A[Employee Books\nSeat] --> B[Unique QR Code\nGenerated per Booking]
    B --> C[Employee Arrives\nat Shuttle]
    C --> D[Employee Shows\nQR Code in App]
    D --> E[Driver Scans\nQR Code]
    E --> F{QR Code Valid\nand Not Used?}
    F -- No --> G[Show Invalid\nor Already Scanned]
    F -- Yes --> H[Booking Status\n→ Onboarded]
    H --> I[Driver Count\nUpdates]
    I --> J([Boarding Confirmed])
```

**Description:** Each confirmed booking generates a unique QR code. The driver scans the code at boarding, replacing the manual Onboard button. A QR code can only be scanned once per trip. `FBR-02`

---

### 12.3 Push Notification Flow

```mermaid
flowchart TD
    A{Notification\nTrigger} --> B[Booking Confirmed]
    A --> C[Booking Cancelled]
    A --> D[Waiting List\nPromotion]
    A --> E[Departure Reminder\n15 min before]
    B --> F[Send Push\nNotification]
    C --> F
    D --> F
    E --> F
    F --> G[Employee Receives\nNotification]
    G --> H{Tap Notification?}
    H -- Yes --> I[Open Relevant\nScreen in App]
    H -- No --> J([Dismissed])
```

**Description:** Push notifications are sent for key booking lifecycle events. Notification preferences are configurable per employee. `FBR-03`

---

### 12.4 Live Shuttle Tracking Flow

```mermaid
flowchart TD
    A[Employee Opens\nActive Booking] --> B{Shuttle\nDeparted?}
    B -- No --> C[Show Estimated\nDeparture Time]
    B -- Yes --> D[/Live Map View/]
    D --> E[Real-Time GPS\nLocation of Shuttle]
    E --> F{Employee\nDestination Reached?}
    F -- No --> E
    F -- Yes --> G[Show Arrival\nNotification]
    G --> H([Trip Completed])
```

**Description:** Employees with an active booking can view the real-time GPS location of their shuttle on a map. Tracking is only visible to employees with a confirmed booking for that trip. `FBR-04`

---

### 12.5 React Native Mobile Flow

```mermaid
flowchart TD
    A([Mobile App\nLaunch]) --> B{Session\nExists?}
    B -- No --> C[/Mobile Login\nScreen/]
    B -- Yes --> D{User Role}
    C --> D
    D -- Employee --> E[/Mobile Employee\nDashboard/]
    D -- Driver --> F[/Mobile Driver\nDashboard/]
    D -- Admin --> G[/Mobile Admin\nDashboard/]
    E --> H[All Employee Flows\nTouch Optimized]
    F --> I[All Driver Flows\nTouch Optimized]
    G --> J[Core Admin Flows\nTouch Optimized]
```

**Description:** The React Native mobile application will replicate all web flows in a touch-optimized interface. Business logic, API calls, and design tokens will be shared across web and mobile platforms. The mobile app will additionally support push notifications and QR code scanning via the device camera.

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
