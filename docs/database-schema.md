# Shuttle Booking System — Database Schema

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [Entity Relationship Overview](#2-entity-relationship-overview)
3. [Entity Definitions](#3-entity-definitions)
   - 3.1 [Employee](#31-employee)
   - 3.2 [Branch](#32-branch)
   - 3.3 [Shuttle](#33-shuttle)
   - 3.4 [Booking](#34-booking)
   - 3.5 [Driver](#35-driver)
   - 3.6 [Admin](#36-admin)
4. [Relationships](#4-relationships)
5. [Data Validation Rules](#5-data-validation-rules)
6. [JSON Server Structure](#6-json-server-structure)
7. [Future Database Considerations](#7-future-database-considerations)

---

## 1. Purpose

The database schema is the single source of truth for the application's data model. It defines every entity, every field, every data type, every constraint, and every relationship before development begins.

Establishing the schema early provides the following benefits:

| Benefit | Description |
|---|---|
| Consistency | All layers — frontend, API, and backend — operate on the same data shape. |
| Migration Safety | The schema is designed to migrate from JSON Server to PostgreSQL, MySQL, SQL Server, MongoDB, or Firebase without restructuring the frontend. |
| AI Code Generation | This document provides the precise field names, types, and constraints needed to generate service files, hooks, and API handlers. |
| Validation Reference | All business rule validations in `business-rules.md` map directly to constraints defined here. |
| Future Proofing | Fields for soft delete, audit trails, and future features are planned from the start to avoid costly schema migrations. |

---

## 2. Entity Relationship Overview

```
Employee
    │
    │  places
    ▼
Booking ◄──────────── Shuttle
                          │
                          │  belongs to
                          ▼
                        Branch

Admin ──── manages ────► Shuttle
Driver ─── operates ───► Shuttle
```

### Relationship Summary

| Relationship | Type | Description |
|---|---|---|
| Employee → Booking | One-to-Many | One employee can have many bookings over time. |
| Shuttle → Booking | One-to-Many | One shuttle trip can have many bookings (up to seat capacity). |
| Branch → Shuttle | One-to-Many | One branch has many evening shuttles. Morning shuttles have no branch. |
| Driver → Shuttle | One-to-One | One driver is assigned to one shuttle at a time. |
| Admin → Shuttle | Many-to-Many (logical) | Admins manage all shuttles. No FK required — enforced via role. |

---

## 3. Entity Definitions

### 3.1 Employee

Represents an organization employee who uses the system to book shuttle seats.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key — unique record identifier | `"1"` |
| `employeeId` | string | Yes | Organization-assigned employee ID. Must be unique. | `"EMP001"` |
| `firstName` | string | Yes | Employee's first name | `"John"` |
| `lastName` | string | Yes | Employee's last name | `"Doe"` |
| `email` | string | Yes | Work email address. Must be unique. Used for login. | `"john.doe@company.com"` |
| `password` | string (hashed) | Yes | Hashed password. Never returned in API responses. | `"$2b$10$..."` |
| `phoneNumber` | string | No | Mobile contact number | `"9876543210"` |
| `department` | string | No | Department within the organization | `"Engineering"` |
| `designation` | string | No | Job title | `"Software Engineer"` |
| `branchId` | string (FK) | Yes | References `Branch.id`. Determines evening shuttle eligibility. | `"BR-VAM"` |
| `role` | string (enum) | Yes | User role. Values: `employee`, `driver`, `admin` | `"employee"` |
| `status` | string (enum) | Yes | Account status. Values: `Active`, `Inactive` | `"Active"` |
| `createdAt` | ISO datetime | Yes | Record creation timestamp | `"2024-01-01T09:00:00.000Z"` |
| `updatedAt` | ISO datetime | Yes | Last update timestamp | `"2024-01-10T14:30:00.000Z"` |

**Constraints:**
- `employeeId` must be unique across all records.
- `email` must be unique across all records.
- `branchId` must reference a valid, existing Branch record.
- `role` must be one of: `employee`, `driver`, `admin`.
- `status` must be one of: `Active`, `Inactive`.

---

### 3.2 Branch

Represents an office branch. Evening shuttles are assigned to branches. Morning shuttles are branch-independent.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key | `"BR-VAM"` |
| `branchCode` | string | Yes | Short unique code for the branch. Must be unique. | `"VAM"` |
| `branchName` | string | Yes | Full display name of the branch. Must be unique. | `"VAM Towers"` |
| `address` | string | No | Physical street address | `"Plot 12, Financial District"` |
| `city` | string | No | City where the branch is located | `"Hyderabad"` |
| `status` | string (enum) | Yes | Branch status. Values: `Active`, `Inactive` | `"Active"` |

**Constraints:**
- `branchCode` must be unique.
- `branchName` must be unique. `BCR-06`
- A branch cannot be deleted if active shuttles or future bookings are associated with it. `BCR-05`

**Seeded Branches:**

| id | branchCode | branchName |
|---|---|---|
| `BR-VAM` | `VAM` | VAM Towers |
| `BR-MAN` | `MAN` | Mantri |
| `BR-PAL` | `PAL` | Palnadu |

---

### 3.3 Shuttle

Represents a single shuttle service with a fixed departure time and seat capacity.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key | `"1"` |
| `shuttleNumber` | string | Yes | Unique shuttle identifier code | `"SH-M-001"` |
| `shuttleType` | string (enum) | Yes | Type of shuttle. Values: `Morning`, `Evening` | `"Morning"` |
| `source` | string | Yes | Departure location | `"Raidurg Metro"` |
| `destination` | string | Yes | Arrival location | `"Office"` |
| `branchId` | string (FK) | Conditional | Required for Evening shuttles. Null for Morning shuttles. | `"BR-VAM"` |
| `departureTime` | string (HH:mm) | Yes | Scheduled departure time in 24-hour format | `"09:00"` |
| `arrivalTime` | string (HH:mm) | No | Estimated arrival time | `"09:45"` |
| `totalSeats` | integer | Yes | Maximum seat capacity. Default: 12. Must be > 0. | `12` |
| `availableSeats` | integer | Yes | Current available seats. Derived: totalSeats minus confirmed bookings. | `8` |
| `driverId` | string (FK) | No | References `Driver.id`. The assigned driver for this shuttle. | `"DRV001"` |
| `status` | string (enum) | Yes | Shuttle status. Values: `Active`, `Disabled` | `"Active"` |
| `createdAt` | ISO datetime | Yes | Record creation timestamp | `"2024-01-01T09:00:00.000Z"` |
| `updatedAt` | ISO datetime | Yes | Last update timestamp | `"2024-01-10T14:30:00.000Z"` |

**Constraints:**
- `shuttleNumber` must be unique.
- `branchId` is required when `shuttleType` is `Evening`. `SR-E-02`, `BCR-02`
- `branchId` must be null when `shuttleType` is `Morning`. `BCR-04`
- `totalSeats` must be greater than 0.
- `availableSeats` cannot be negative.
- `totalSeats` cannot be reduced below the current confirmed booking count. `VR-07`
- A shuttle with `status: Disabled` must not appear in employee shuttle listings. `SR-G-05`
- A shuttle cannot be deleted if active or future bookings exist. `VR-09`

---

### 3.4 Booking

Represents a single seat reservation made by an employee for a specific shuttle trip.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key | `"101"` |
| `bookingReference` | string | Yes | Human-readable unique booking reference. Must be unique. | `"BK-20240115-001"` |
| `employeeId` | string (FK) | Yes | References `Employee.id`. The employee who made the booking. | `"EMP001"` |
| `shuttleId` | string (FK) | Yes | References `Shuttle.id`. The shuttle that was booked. | `"1"` |
| `bookingDate` | string (YYYY-MM-DD) | Yes | The date for which the seat is reserved. | `"2024-01-15"` |
| `bookingStatus` | string (enum) | Yes | Current booking status. Values: `Confirmed`, `Cancelled`, `Onboarded`, `Missed` | `"Confirmed"` |
| `onboardStatus` | string (enum) | Yes | Boarding confirmation status. Values: `Pending`, `Onboard`, `Missed` | `"Pending"` |
| `bookingTime` | ISO datetime | Yes | Timestamp when the booking was created. Used for FCFS ordering. | `"2024-01-15T07:45:00.000Z"` |
| `cancellationTime` | ISO datetime | No | Timestamp when the booking was cancelled. Null if not cancelled. | `"2024-01-15T08:00:00.000Z"` |
| `remarks` | string | No | Optional notes or reason for cancellation | `"Plans changed"` |

**Constraints:**
- `bookingReference` must be unique. `DVR-01`
- An employee may have only one active (`Confirmed`) booking per shuttle per date. `BR-04`, `VR-02`
- `bookingStatus` must be one of: `Confirmed`, `Cancelled`, `Onboarded`, `Missed`. `BR-09`
- `onboardStatus` must be one of: `Pending`, `Onboard`, `Missed`.
- `bookingDate` is mandatory. `BR-08`
- Cancellation is only permitted when `bookingStatus` is `Confirmed` and before shuttle departure. `BR-07`
- `onboardStatus` can only transition from `Pending` to `Onboard` — this is irreversible. `OR-04`
- A booking with `bookingStatus: Confirmed` at departure time is automatically set to `Missed`. `BR-10`

**Booking Status Transitions:**

| From | To | Trigger |
|---|---|---|
| — | `Confirmed` | Employee reserves seat |
| `Confirmed` | `Cancelled` | Employee cancels before departure |
| `Confirmed` | `Onboarded` | Employee clicks Onboard before departure |
| `Confirmed` | `Missed` | System marks at departure time |

---

### 3.5 Driver

Represents a shuttle driver. A driver is assigned to operate a specific shuttle.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key | `"DRV001"` |
| `employeeId` | string (FK) | Yes | References `Employee.id`. Links driver to their employee record. | `"EMP010"` |
| `driverName` | string | Yes | Full display name of the driver | `"Ravi Kumar"` |
| `phoneNumber` | string | Yes | Driver's contact number | `"9876501234"` |
| `licenseNumber` | string | No | Driving license number | `"TS09 20190012345"` |
| `assignedShuttleId` | string (FK) | No | References `Shuttle.id`. The shuttle currently assigned to this driver. | `"1"` |
| `status` | string (enum) | Yes | Driver status. Values: `Active`, `Inactive` | `"Active"` |

---

### 3.6 Admin

Represents a system administrator. Admins have full operational authority over the system.

| Field | Data Type | Required | Description | Example |
|---|---|---|---|---|
| `id` | string (UUID) | Yes | Primary key | `"ADM001"` |
| `employeeId` | string (FK) | Yes | References `Employee.id`. Links admin to their employee record. | `"EMP020"` |
| `role` | string (enum) | Yes | Admin role level. Values: `superadmin`, `admin` | `"admin"` |
| `permissions` | array of strings | No | Granular permission list for future role-based access control | `["manage_shuttles", "view_reports"]` |

---

## 4. Relationships

```mermaid
erDiagram
    EMPLOYEE {
        string id PK
        string employeeId
        string firstName
        string lastName
        string email
        string role
        string branchId FK
        string status
    }

    BRANCH {
        string id PK
        string branchCode
        string branchName
        string status
    }

    SHUTTLE {
        string id PK
        string shuttleNumber
        string shuttleType
        string branchId FK
        string departureTime
        int totalSeats
        int availableSeats
        string driverId FK
        string status
    }

    BOOKING {
        string id PK
        string bookingReference
        string employeeId FK
        string shuttleId FK
        string bookingDate
        string bookingStatus
        string onboardStatus
        string bookingTime
    }

    DRIVER {
        string id PK
        string employeeId FK
        string driverName
        string assignedShuttleId FK
        string status
    }

    ADMIN {
        string id PK
        string employeeId FK
        string role
    }

    EMPLOYEE ||--o{ BOOKING : "places"
    SHUTTLE ||--o{ BOOKING : "has"
    BRANCH ||--o{ SHUTTLE : "hosts"
    DRIVER ||--o| SHUTTLE : "operates"
    EMPLOYEE ||--o| DRIVER : "is"
    EMPLOYEE ||--o| ADMIN : "is"
```

---

## 5. Data Validation Rules

| Rule ID | Entity | Field | Validation |
|---|---|---|---|
| DVR-01 | Booking | `bookingReference` | Must be unique across all booking records. |
| DVR-02 | Employee | `employeeId` | Must be unique across all employee records. |
| DVR-03 | Employee | `email` | Must be unique. Must be a valid email format. |
| DVR-04 | Shuttle | `totalSeats` | Must be a positive integer greater than 0. |
| DVR-05 | Shuttle | `availableSeats` | Cannot be negative. Cannot exceed `totalSeats`. |
| DVR-06 | Booking | `bookingDate` | Mandatory. Must be a valid date in `YYYY-MM-DD` format. |
| DVR-07 | Shuttle | `departureTime` | Mandatory. Must be a valid time in `HH:mm` format. |
| DVR-08 | Booking | Uniqueness | Only one `Confirmed` booking per `employeeId` + `shuttleId` + `bookingDate` combination. `BR-04` |
| DVR-09 | Shuttle | `branchId` | Required when `shuttleType` is `Evening`. Must be null when `shuttleType` is `Morning`. |
| DVR-10 | Branch | `branchName` | Must be unique. `BCR-06` |
| DVR-11 | Shuttle | Capacity Reduction | `totalSeats` cannot be set below the count of `Confirmed` bookings for that shuttle. `VR-07` |
| DVR-12 | Branch | Deletion | Cannot delete a branch that has associated active shuttles or future bookings. `BCR-05` |
| DVR-13 | Shuttle | Deletion | Cannot delete a shuttle that has active or future bookings. `VR-09` |
| DVR-14 | Booking | `bookingStatus` | Must be one of: `Confirmed`, `Cancelled`, `Onboarded`, `Missed`. |
| DVR-15 | Booking | `onboardStatus` | Must be one of: `Pending`, `Onboard`, `Missed`. |

---

## 6. JSON Server Structure

The following `db.json` file represents the complete mock database for development with JSON Server.

```json
{
  "branches": [
    {
      "id": "BR-VAM",
      "branchCode": "VAM",
      "branchName": "VAM Towers",
      "address": "Plot 12, Financial District, Nanakramguda",
      "city": "Hyderabad",
      "status": "Active"
    },
    {
      "id": "BR-MAN",
      "branchCode": "MAN",
      "branchName": "Mantri",
      "address": "Mantri Commerce, Mahadevapura",
      "city": "Hyderabad",
      "status": "Active"
    },
    {
      "id": "BR-PAL",
      "branchCode": "PAL",
      "branchName": "Palnadu",
      "address": "Palnadu Tech Park, Gachibowli",
      "city": "Hyderabad",
      "status": "Active"
    }
  ],

  "employees": [
    {
      "id": "1",
      "employeeId": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@company.com",
      "password": "hashed_password",
      "phoneNumber": "9876543210",
      "department": "Engineering",
      "designation": "Software Engineer",
      "branchId": "BR-VAM",
      "role": "employee",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "2",
      "employeeId": "EMP002",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane.smith@company.com",
      "password": "hashed_password",
      "phoneNumber": "9876543211",
      "department": "HR",
      "designation": "HR Manager",
      "branchId": "BR-MAN",
      "role": "employee",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "10",
      "employeeId": "EMP010",
      "firstName": "Ravi",
      "lastName": "Kumar",
      "email": "ravi.kumar@company.com",
      "password": "hashed_password",
      "phoneNumber": "9876501234",
      "department": "Operations",
      "designation": "Driver",
      "branchId": "BR-VAM",
      "role": "driver",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "20",
      "employeeId": "EMP020",
      "firstName": "Priya",
      "lastName": "Sharma",
      "email": "priya.sharma@company.com",
      "password": "hashed_password",
      "phoneNumber": "9876509999",
      "department": "Administration",
      "designation": "System Administrator",
      "branchId": "BR-VAM",
      "role": "admin",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    }
  ],

  "drivers": [
    {
      "id": "DRV001",
      "employeeId": "EMP010",
      "driverName": "Ravi Kumar",
      "phoneNumber": "9876501234",
      "licenseNumber": "TS09 20190012345",
      "assignedShuttleId": "1",
      "status": "Active"
    },
    {
      "id": "DRV002",
      "employeeId": "EMP011",
      "driverName": "Suresh Reddy",
      "phoneNumber": "9876501235",
      "licenseNumber": "TS09 20190012346",
      "assignedShuttleId": "2",
      "status": "Active"
    }
  ],

  "admins": [
    {
      "id": "ADM001",
      "employeeId": "EMP020",
      "role": "admin",
      "permissions": ["manage_shuttles", "manage_branches", "view_reports", "view_bookings"]
    }
  ],

  "shuttles": [
    {
      "id": "1",
      "shuttleNumber": "SH-M-001",
      "shuttleType": "Morning",
      "source": "Raidurg Metro",
      "destination": "Office",
      "branchId": null,
      "departureTime": "09:00",
      "arrivalTime": "09:45",
      "totalSeats": 12,
      "availableSeats": 8,
      "driverId": "DRV001",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "2",
      "shuttleNumber": "SH-M-002",
      "shuttleType": "Morning",
      "source": "Raidurg Metro",
      "destination": "Office",
      "branchId": null,
      "departureTime": "09:15",
      "arrivalTime": "10:00",
      "totalSeats": 12,
      "availableSeats": 12,
      "driverId": "DRV002",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "3",
      "shuttleNumber": "SH-E-VAM-001",
      "shuttleType": "Evening",
      "source": "VAM Towers",
      "destination": "Raidurg Metro",
      "branchId": "BR-VAM",
      "departureTime": "18:30",
      "arrivalTime": "19:15",
      "totalSeats": 12,
      "availableSeats": 5,
      "driverId": "DRV001",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    },
    {
      "id": "4",
      "shuttleNumber": "SH-E-MAN-001",
      "shuttleType": "Evening",
      "source": "Mantri",
      "destination": "Raidurg Metro",
      "branchId": "BR-MAN",
      "departureTime": "18:30",
      "arrivalTime": "19:15",
      "totalSeats": 12,
      "availableSeats": 9,
      "driverId": "DRV002",
      "status": "Active",
      "createdAt": "2024-01-01T09:00:00.000Z",
      "updatedAt": "2024-01-01T09:00:00.000Z"
    }
  ],

  "bookings": [
    {
      "id": "101",
      "bookingReference": "BK-20240115-001",
      "employeeId": "1",
      "shuttleId": "1",
      "bookingDate": "2024-01-15",
      "bookingStatus": "Confirmed",
      "onboardStatus": "Pending",
      "bookingTime": "2024-01-15T07:45:00.000Z",
      "cancellationTime": null,
      "remarks": ""
    },
    {
      "id": "102",
      "bookingReference": "BK-20240115-002",
      "employeeId": "2",
      "shuttleId": "1",
      "bookingDate": "2024-01-15",
      "bookingStatus": "Confirmed",
      "onboardStatus": "Onboard",
      "bookingTime": "2024-01-15T07:50:00.000Z",
      "cancellationTime": null,
      "remarks": ""
    },
    {
      "id": "103",
      "bookingReference": "BK-20240114-001",
      "employeeId": "1",
      "shuttleId": "3",
      "bookingDate": "2024-01-14",
      "bookingStatus": "Cancelled",
      "onboardStatus": "Missed",
      "bookingTime": "2024-01-14T17:00:00.000Z",
      "cancellationTime": "2024-01-14T17:30:00.000Z",
      "remarks": "Plans changed"
    }
  ]
}
```

---

## 7. Future Database Considerations

### 7.1 Indexes

When migrating to a relational database, the following indexes should be created for query performance:

| Table | Index Fields | Reason |
|---|---|---|
| `bookings` | `employeeId`, `bookingDate` | Employee booking history queries |
| `bookings` | `shuttleId`, `bookingDate`, `bookingStatus` | Seat availability and occupancy queries |
| `bookings` | `bookingReference` | Unique lookup by reference |
| `shuttles` | `shuttleType`, `status` | Filtering active morning/evening shuttles |
| `shuttles` | `branchId`, `departureTime` | Branch-specific evening shuttle queries |
| `employees` | `email` | Login authentication lookup |
| `employees` | `employeeId` | Employee ID lookup |

### 7.2 Foreign Keys

| Table | Field | References |
|---|---|---|
| `employees` | `branchId` | `branches.id` |
| `shuttles` | `branchId` | `branches.id` (nullable) |
| `shuttles` | `driverId` | `drivers.id` (nullable) |
| `bookings` | `employeeId` | `employees.id` |
| `bookings` | `shuttleId` | `shuttles.id` |
| `drivers` | `employeeId` | `employees.id` |
| `admins` | `employeeId` | `employees.id` |

### 7.3 Audit Fields

All tables should include the following audit fields in production:

| Field | Type | Description |
|---|---|---|
| `createdAt` | datetime | Timestamp of record creation |
| `updatedAt` | datetime | Timestamp of last update |
| `createdBy` | string (FK) | Employee ID who created the record |
| `updatedBy` | string (FK) | Employee ID who last updated the record |

### 7.4 Soft Delete

Rather than permanently deleting records, production tables should implement soft delete:

| Field | Type | Description |
|---|---|---|
| `isDeleted` | boolean | Marks record as deleted without removing it |
| `deletedAt` | datetime | Timestamp of soft deletion |
| `deletedBy` | string (FK) | Employee ID who performed the deletion |

All queries must filter `WHERE isDeleted = false` by default.

### 7.5 History Tables

For full audit trails, consider shadow/history tables for:

- `bookings_history` — records every status change with timestamp and actor
- `shuttles_history` — records every configuration change
- `branches_history` — records branch modifications

### 7.6 Waiting List Table (Future)

```
waiting_list
  id, employeeId, shuttleId, bookingDate, joinedAt, position, status
```

### 7.7 Notifications Table (Future)

```
notifications
  id, employeeId, type, title, message, isRead, createdAt
```

### 7.8 QR Boarding Table (Future)

```
qr_codes
  id, bookingId, qrToken, isScanned, scannedAt
```

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
