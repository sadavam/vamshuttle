# Shuttle Booking System — Business Rules

---

## Table of Contents

1. [Overview](#1-overview)
2. [Shuttle Rules](#2-shuttle-rules)
3. [Booking Rules](#3-booking-rules)
4. [Onboarding Rules](#4-onboarding-rules)
5. [Branch Rules](#5-branch-rules)
6. [Admin Rules](#6-admin-rules)
7. [Employee Rules](#7-employee-rules)
8. [Driver Rules](#8-driver-rules)
9. [Validation Rules](#9-validation-rules)
10. [Future Business Rules](#10-future-business-rules)

---

## 1. Overview

Business rules define the policies, constraints, and behavioral expectations that govern how the Shuttle Booking System operates. They are independent of technology and serve as the authoritative reference for all design, development, and testing decisions.

These rules must be respected at every layer of the application — user interface, application logic, and data persistence. Any feature, screen, or workflow that conflicts with a rule defined in this document must be revised before release.

This document is intended for:

- **Product Owners** — to validate that the system behaves according to organizational policy.
- **Business Analysts** — to translate operational requirements into acceptance criteria.
- **Developers** — to implement correct system behavior and enforce constraints.
- **QA Engineers** — to derive test cases and edge case scenarios.
- **AI Code Generation** — to serve as a grounding reference when generating feature implementations.

---

## 2. Shuttle Rules

### 2.1 Morning Shuttles

| Rule ID | Rule |
|---|---|
| SR-M-01 | All morning shuttles originate exclusively from **Raidurg Metro Station**. |
| SR-M-02 | Morning shuttles are **not branch-specific**. Any employee from any branch may book a morning shuttle. |
| SR-M-03 | Morning shuttles depart every **15 minutes** starting at **9:00 AM** and ending at **11:30 AM**. |
| SR-M-04 | Each morning shuttle has a configurable seat capacity with a **default of 12 seats**. |

### 2.2 Evening Shuttles

| Rule ID | Rule |
|---|---|
| SR-E-01 | Evening shuttles depart from **office branches**, not from Raidurg Metro. |
| SR-E-02 | Each evening shuttle is **mapped to exactly one office branch**. |
| SR-E-03 | An employee may only book an evening shuttle that belongs to **their assigned branch**. |
| SR-E-04 | Evening shuttles depart every **15 minutes** starting at **6:30 PM** and ending at **9:00 PM**. |
| SR-E-05 | Each evening shuttle has a configurable seat capacity with a **default of 12 seats**. |

### 2.3 General Shuttle Rules

| Rule ID | Rule |
|---|---|
| SR-G-01 | Shuttle timings are **configurable by Admin** and are not hardcoded. |
| SR-G-02 | Seat capacity per shuttle is **configurable by Admin**. |
| SR-G-03 | The default seat capacity for any shuttle is **12 seats**. |
| SR-G-04 | A shuttle may be **disabled by Admin**, making it unavailable for booking without deleting it. |
| SR-G-05 | A disabled shuttle must not appear in the employee's list of available shuttles. |

---

## 3. Booking Rules

| Rule ID | Rule |
|---|---|
| BR-01 | Seat allocation follows a strict **First Come, First Served (FCFS)** model based on booking timestamp. |
| BR-02 | An employee may reserve **only one seat per shuttle trip**. |
| BR-03 | An employee may not book a shuttle if **all seats are already reserved** (capacity is full). |
| BR-04 | **Duplicate bookings are not permitted.** An employee who already holds an active booking for a shuttle trip cannot book the same trip again. |
| BR-05 | An employee may **cancel a reservation** at any time before the shuttle's scheduled departure. |
| BR-06 | A cancelled seat is **immediately released** and becomes available for other employees to book. |
| BR-07 | Cancellation is **not permitted after the shuttle has departed**. |
| BR-08 | Upon successful reservation, the employee must receive a **booking confirmation** with trip details. |
| BR-09 | Booking status must reflect one of the following states: `Confirmed`, `Cancelled`, `Onboarded`, `Missed`. |
| BR-10 | A booking transitions to `Missed` if the employee did not click **Onboard** before the shuttle departed. |

---

## 4. Onboarding Rules

| Rule ID | Rule |
|---|---|
| OR-01 | An employee confirms physical boarding by clicking the **Onboard** button in the application when entering the shuttle. |
| OR-02 | The **Onboard** action is only available to employees who hold an active `Confirmed` booking for the current trip. |
| OR-03 | The **Onboard** action is only available **before the shuttle departs**. It must be disabled or hidden after departure. |
| OR-04 | Once an employee has clicked **Onboard**, the action **cannot be reversed**. The booking status transitions permanently to `Onboarded`. |
| OR-05 | The driver's view must reflect the updated **onboard count in real time** as employees confirm boarding. |
| OR-06 | The driver must be able to view the list of employees who are **booked but have not yet boarded** (pending passengers). |
| OR-07 | An employee who does not click **Onboard** before departure is marked as `Missed` and their seat is recorded as unused. |

---

## 5. Branch Rules

### 5.1 Defined Branches

The organization currently operates three office branches:

| Branch ID | Branch Name |
|---|---|
| BR-VAM | VAM Towers |
| BR-MAN | Mantri |
| BR-PAL | Palnadu |

### 5.2 Branch Business Rules

| Rule ID | Rule |
|---|---|
| BCR-01 | Each office branch is a distinct entity that can be **created, updated, or removed by Admin**. |
| BCR-02 | Every evening shuttle must be **assigned to exactly one branch** at the time of creation. |
| BCR-03 | An employee booking an evening shuttle must select a shuttle that belongs to **their own branch**. |
| BCR-04 | Morning shuttles are **not assigned to any branch** and are accessible to employees of all branches. |
| BCR-05 | Deleting a branch must be **blocked** if active shuttles or future bookings are associated with it. |
| BCR-06 | Branch names must be **unique** within the system. |

---

## 6. Admin Rules

Admins have full operational authority over the system. All admin actions are privileged and must be protected from employee and driver access.

| Rule ID | Capability | Rule |
|---|---|---|
| AR-01 | Create Shuttle | Admin can create a new shuttle with timing, capacity, type (morning/evening), and branch assignment. |
| AR-02 | Update Shuttle | Admin can modify any attribute of an existing shuttle including timing, capacity, and branch. |
| AR-03 | Delete Shuttle | Admin can permanently delete a shuttle. Deletion must be blocked if active or future bookings exist. |
| AR-04 | Disable Shuttle | Admin can disable a shuttle to prevent new bookings without deleting historical data. |
| AR-05 | Change Timings | Admin can update departure times for any shuttle. |
| AR-06 | Change Seat Capacity | Admin can update the seat capacity of any shuttle. Reducing capacity below the current confirmed booking count must be blocked. |
| AR-07 | Manage Branches | Admin can add new branches, update branch names, and remove branches (subject to BCR-05). |
| AR-08 | View All Bookings | Admin can view all bookings across all employees, shuttles, branches, and dates. |
| AR-09 | View Occupancy | Admin can view real-time seat occupancy for any shuttle trip. |
| AR-10 | View Reports | Admin can access reports on bookings, cancellations, occupancy rates, and shuttle utilization. |

---

## 7. Employee Rules

Employees interact with the system solely to manage their own shuttle reservations. Employees must not have access to other employees' booking data, admin configuration, or driver views.

| Rule ID | Capability | Rule |
|---|---|---|
| ER-01 | Login | Employee must authenticate before accessing any feature of the system. |
| ER-02 | View Shuttles | Employee can view available shuttles with real-time seat availability. |
| ER-03 | Reserve Seat | Employee can book one seat per shuttle trip, subject to all booking rules in Section 3. |
| ER-04 | Cancel Reservation | Employee can cancel their own booking before shuttle departure. |
| ER-05 | View Booking History | Employee can view a chronological list of all their past bookings. |
| ER-06 | View Booking Status | Employee can view the current status of any active or past booking. |
| ER-07 | Mark Onboard | Employee can click **Onboard** to confirm physical boarding, subject to onboarding rules in Section 4. |
| ER-08 | Data Isolation | An employee must only see and manage their own bookings. Access to other employees' data is not permitted. |

---

## 8. Driver Rules

Drivers have a read-only operational view of their assigned shuttle trip. Drivers must not have access to admin configuration, employee personal data beyond what is necessary for boarding, or other drivers' trips.

| Rule ID | Capability | Rule |
|---|---|---|
| DR-01 | View Booked Passengers | Driver can view the list of employees booked for their assigned trip. |
| DR-02 | View Onboard Count | Driver can see the real-time count of employees who have confirmed boarding. |
| DR-03 | View Pending Passengers | Driver can see the list of employees who are booked but have not yet clicked **Onboard**. |
| DR-04 | Trip Scope | Driver's view is scoped to their **assigned trip only**. They cannot view data for other trips or drivers. |
| DR-05 | Read Only | Drivers cannot modify bookings, cancel reservations, or alter any system configuration. |

---

## 9. Validation Rules

The following validations must be enforced at the application level. Each validation must produce a clear, user-friendly error message.

| Rule ID | Trigger Condition | Validation Behavior |
|---|---|---|
| VR-01 | **Full Capacity** | If all seats on a shuttle are reserved, the booking action must be blocked. The employee must be shown a message indicating the shuttle is full. |
| VR-02 | **Duplicate Booking** | If an employee attempts to book a shuttle trip they have already booked, the action must be blocked with a message indicating an active booking already exists for that trip. |
| VR-03 | **Invalid Shuttle** | If an employee attempts to book a shuttle that does not exist, is disabled, or has already departed, the action must be blocked. |
| VR-04 | **Cancellation After Departure** | If an employee attempts to cancel a booking after the shuttle's scheduled departure time, the cancellation must be blocked. |
| VR-05 | **Invalid Onboard Action** | If an employee attempts to click **Onboard** without a confirmed booking, after departure, or after already onboarding, the action must be blocked. |
| VR-06 | **Branch Mismatch** | If an employee attempts to book an evening shuttle that does not belong to their branch, the action must be blocked. |
| VR-07 | **Capacity Reduction Conflict** | If an Admin attempts to reduce shuttle seat capacity below the number of currently confirmed bookings, the action must be blocked with a message showing the current booking count. |
| VR-08 | **Branch Deletion Conflict** | If an Admin attempts to delete a branch that has active shuttles or future bookings, the deletion must be blocked. |
| VR-09 | **Shuttle Deletion Conflict** | If an Admin attempts to delete a shuttle that has active or future bookings, the deletion must be blocked. |
| VR-10 | **Unauthenticated Access** | Any attempt to access a protected route without a valid session must redirect the user to the login screen. |

---

## 10. Future Business Rules

The following rules are not in scope for the initial release but must be considered during architecture and data modelling to avoid costly rework.

| Rule ID | Enhancement | Business Rule |
|---|---|---|
| FBR-01 | **Waiting List** | When a shuttle reaches full capacity, employees may join a waiting list. If a confirmed booking is cancelled, the first employee on the waiting list must be automatically promoted to a confirmed booking and notified. |
| FBR-02 | **QR Code Boarding** | Each confirmed booking will generate a unique QR code. The driver or a scanner will validate the QR code at boarding, replacing the manual **Onboard** button. A QR code may only be scanned once per trip. |
| FBR-03 | **Push Notifications** | Employees must receive push notifications for booking confirmation, cancellation, waiting list promotion, and shuttle departure reminders. Notification preferences must be configurable per employee. |
| FBR-04 | **Live Shuttle Tracking** | Employees must be able to view the real-time GPS location of their booked shuttle on a map. Tracking data must only be visible to employees with an active booking for that trip. |
| FBR-05 | **Multiple Routes** | Shuttles must support configurable multi-stop routes. Employees must be able to select their boarding stop at the time of booking. Seat availability must be calculated per stop segment. |
| FBR-06 | **Authentication Integration** | The system must support SSO login via an enterprise identity provider (e.g., Azure AD, Okta). Employee role and branch assignment must be derived from the identity provider's directory attributes. |

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
