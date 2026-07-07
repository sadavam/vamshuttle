# Shuttle Booking System — API Contract

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [API Design Principles](#2-api-design-principles)
3. [Response Standards](#3-response-standards)
4. [Error Format](#4-error-format)
5. [Pagination, Filtering, and Sorting](#5-pagination-filtering-and-sorting)
6. [Authentication APIs](#6-authentication-apis)
7. [Employee APIs](#7-employee-apis)
8. [Shuttle APIs](#8-shuttle-apis)
9. [Booking APIs](#9-booking-apis)
10. [Driver APIs](#10-driver-apis)
11. [Admin APIs](#11-admin-apis)
12. [Future API Considerations](#12-future-api-considerations)

---

## 1. Purpose

An API contract is the single source of truth that defines how the frontend and backend communicate. It specifies every endpoint, its expected request shape, its response shape, and all possible error conditions — before a single line of backend code is written.

Establishing this contract early provides the following benefits:

| Benefit | Description |
|---|---|
| Frontend Independence | The React frontend can be built against JSON Server using this contract without waiting for a real backend. |
| Backend Agnosticism | Any backend — Node.js, .NET, Java, Firebase, or Supabase — can implement this contract without requiring frontend changes. |
| Consistency | All API responses follow the same structure, making error handling and data consumption predictable across the entire application. |
| Parallel Development | Frontend and backend teams can work simultaneously using this contract as the shared interface. |
| AI Code Generation | This document serves as a precise specification for generating service files, hooks, and API integration code. |

---

## 2. API Design Principles

| Principle | Description |
|---|---|
| RESTful | All endpoints follow REST conventions — resources are nouns, HTTP methods express intent. |
| JSON | All request bodies and response payloads are `application/json`. |
| Standard HTTP Status Codes | Every response uses the appropriate HTTP status code. |
| Consistent Naming | All endpoint paths use lowercase `kebab-case`. All JSON fields use `camelCase`. |
| Resource-Based Endpoints | Endpoints are organized around resources: `/employees`, `/shuttles`, `/bookings`, `/branches`, `/drivers`. |
| Versioning Ready | All endpoints are prefixed with `/api/v1` to support future versioning without breaking changes. |
| Stateless | Each request contains all information needed to process it. No server-side session state is assumed. |

### Base URL

```
Development (JSON Server):  http://localhost:3001
Production (Future):        https://api.shuttlebooking.com/api/v1
```

### HTTP Methods

| Method | Usage |
|---|---|
| `GET` | Retrieve a resource or list of resources |
| `POST` | Create a new resource |
| `PUT` | Replace an existing resource entirely |
| `PATCH` | Partially update an existing resource |
| `DELETE` | Remove a resource |

---

## 3. Response Standards

All successful responses follow this envelope structure:

```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully.",
  "timestamp": "2024-01-15T09:30:00.000Z"
}
```

All list responses include pagination metadata:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  },
  "message": "Records retrieved successfully.",
  "timestamp": "2024-01-15T09:30:00.000Z"
}
```

### HTTP Status Code Reference

| Code | Meaning | When Used |
|---|---|---|
| `200` | OK | Successful GET, PUT, PATCH |
| `201` | Created | Successful POST (resource created) |
| `204` | No Content | Successful DELETE |
| `400` | Bad Request | Validation failure, malformed request |
| `401` | Unauthorized | Missing or invalid authentication token |
| `403` | Forbidden | Authenticated but insufficient role permissions |
| `404` | Not Found | Resource does not exist |
| `409` | Conflict | Duplicate booking, branch name conflict |
| `422` | Unprocessable Entity | Business rule violation |
| `500` | Internal Server Error | Unexpected server-side failure |

---

## 4. Error Format

All error responses follow this structure:

```json
{
  "success": false,
  "error": {
    "code": "DUPLICATE_BOOKING",
    "message": "You already have an active booking for this shuttle trip.",
    "field": "shuttleId",
    "ruleRef": "BR-04"
  },
  "timestamp": "2024-01-15T09:30:00.000Z"
}
```

### Standard Error Codes

| Error Code | HTTP Status | Business Rule |
|---|---|---|
| `INVALID_CREDENTIALS` | 401 | — |
| `UNAUTHORIZED` | 401 | VR-10 |
| `FORBIDDEN` | 403 | — |
| `SHUTTLE_FULL` | 422 | VR-01, BR-03 |
| `DUPLICATE_BOOKING` | 409 | VR-02, BR-04 |
| `INVALID_SHUTTLE` | 404 | VR-03 |
| `CANCELLATION_AFTER_DEPARTURE` | 422 | VR-04, BR-07 |
| `INVALID_ONBOARD` | 422 | VR-05 |
| `BRANCH_MISMATCH` | 422 | VR-06, BCR-03 |
| `CAPACITY_CONFLICT` | 422 | VR-07, AR-06 |
| `BRANCH_DELETE_CONFLICT` | 409 | VR-08, BCR-05 |
| `SHUTTLE_DELETE_CONFLICT` | 409 | VR-09 |
| `NOT_FOUND` | 404 | — |
| `VALIDATION_ERROR` | 400 | — |
| `INTERNAL_ERROR` | 500 | — |

---

## 5. Pagination, Filtering, and Sorting

### Pagination Query Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `_page` | number | 1 | Page number |
| `_limit` | number | 10 | Records per page |

### Filtering Query Parameters

Append field name as query parameter:

```
GET /api/v1/bookings?employeeId=EMP001&bookingStatus=Confirmed
GET /api/v1/shuttles?shuttleType=Morning&status=Active
```

### Sorting Query Parameters

| Parameter | Example | Description |
|---|---|---|
| `_sort` | `_sort=departureTime` | Field to sort by |
| `_order` | `_order=asc` or `_order=desc` | Sort direction |

### Combined Example

```
GET /api/v1/bookings?employeeId=EMP001&bookingStatus=Confirmed&_sort=bookingDate&_order=desc&_page=1&_limit=10
```

---

## 6. Authentication APIs

### 6.1 Login

| Attribute | Value |
|---|---|
| Method | `POST` |
| URL | `/api/v1/auth/login` |
| Description | Authenticates a user and returns a session token with role information. |
| Access | Public |

**Request Body**

```json
{
  "email": "john.doe@company.com",
  "password": "password123"
}
```

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "token": "<jwt_token>",
    "user": {
      "id": "1",
      "employeeId": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@company.com",
      "role": "employee",
      "branchId": "BR-VAM"
    }
  },
  "message": "Login successful."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Email or password missing |
| 401 | `INVALID_CREDENTIALS` | Wrong email or password |

---

### 6.2 Logout

| Attribute | Value |
|---|---|
| Method | `POST` |
| URL | `/api/v1/auth/logout` |
| Description | Invalidates the current user session. |
| Access | Authenticated |

**Request Body** — None

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": null,
  "message": "Logged out successfully."
}
```

---

### 6.3 Get Current User

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/auth/me` |
| Description | Returns the profile of the currently authenticated user. |
| Access | Authenticated |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "employeeId": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "role": "employee",
    "branchId": "BR-VAM",
    "department": "Engineering",
    "designation": "Software Engineer"
  }
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 401 | `UNAUTHORIZED` | No valid session token |

---

## 7. Employee APIs

### 7.1 Get Employee by ID

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/employees/:id` |
| Description | Returns the profile of a specific employee. |
| Access | Employee (own profile), Admin |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "employeeId": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "phoneNumber": "9876543210",
    "department": "Engineering",
    "designation": "Software Engineer",
    "branchId": "BR-VAM",
    "status": "Active"
  }
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 401 | `UNAUTHORIZED` | Not authenticated |
| 403 | `FORBIDDEN` | Employee accessing another employee's profile |
| 404 | `NOT_FOUND` | Employee does not exist |

---

### 7.2 Update Employee Profile

| Attribute | Value |
|---|---|
| Method | `PATCH` |
| URL | `/api/v1/employees/:id` |
| Description | Updates the employee's own profile fields. |
| Access | Employee (own profile), Admin |

**Request Body**

```json
{
  "phoneNumber": "9876500000",
  "designation": "Senior Software Engineer"
}
```

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "1",
    "employeeId": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "9876500000",
    "designation": "Senior Software Engineer"
  },
  "message": "Profile updated successfully."
}
```

---

## 8. Shuttle APIs

### 8.1 Get All Shuttles

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/shuttles` |
| Description | Returns a list of all active shuttles. Supports filtering by type and branch. |
| Access | Employee, Driver, Admin |

**Query Parameters**

| Parameter | Type | Example |
|---|---|---|
| `shuttleType` | string | `Morning` or `Evening` |
| `branchId` | string | `BR-VAM` |
| `status` | string | `Active` |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "shuttleNumber": "SH-M-001",
      "shuttleType": "Morning",
      "source": "Raidurg Metro",
      "destination": "Office",
      "branchId": null,
      "departureTime": "09:00",
      "totalSeats": 12,
      "availableSeats": 8,
      "status": "Active"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 11, "totalPages": 2 }
}
```

---

### 8.2 Get Shuttle by ID

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/shuttles/:id` |
| Description | Returns details of a specific shuttle. |
| Access | Employee, Driver, Admin |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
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
    "status": "Active"
  }
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 404 | `NOT_FOUND` | Shuttle does not exist |

---

### 8.3 Create Shuttle

| Attribute | Value |
|---|---|
| Method | `POST` |
| URL | `/api/v1/shuttles` |
| Description | Creates a new shuttle. Morning shuttles require no branchId. Evening shuttles require a branchId. |
| Access | Admin only |

**Request Body**

```json
{
  "shuttleNumber": "SH-E-VAM-001",
  "shuttleType": "Evening",
  "source": "VAM Towers",
  "destination": "Raidurg Metro",
  "branchId": "BR-VAM",
  "departureTime": "18:30",
  "totalSeats": 12,
  "driverId": "DRV001"
}
```

**Success Response — 201 Created**

```json
{
  "success": true,
  "data": {
    "id": "12",
    "shuttleNumber": "SH-E-VAM-001",
    "shuttleType": "Evening",
    "branchId": "BR-VAM",
    "departureTime": "18:30",
    "totalSeats": 12,
    "availableSeats": 12,
    "status": "Active"
  },
  "message": "Shuttle created successfully."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Required fields missing |
| 403 | `FORBIDDEN` | Non-admin attempting to create |

---

### 8.4 Update Shuttle

| Attribute | Value |
|---|---|
| Method | `PUT` |
| URL | `/api/v1/shuttles/:id` |
| Description | Updates shuttle details. Capacity cannot be reduced below confirmed booking count. |
| Access | Admin only |

**Request Body**

```json
{
  "departureTime": "18:45",
  "totalSeats": 14,
  "status": "Active"
}
```

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": { "id": "12", "departureTime": "18:45", "totalSeats": 14 },
  "message": "Shuttle updated successfully."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 404 | `NOT_FOUND` | Shuttle does not exist |
| 422 | `CAPACITY_CONFLICT` | New capacity below confirmed booking count |

---

### 8.5 Delete Shuttle

| Attribute | Value |
|---|---|
| Method | `DELETE` |
| URL | `/api/v1/shuttles/:id` |
| Description | Permanently deletes a shuttle. Blocked if active or future bookings exist. |
| Access | Admin only |

**Success Response — 204 No Content**

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 404 | `NOT_FOUND` | Shuttle does not exist |
| 409 | `SHUTTLE_DELETE_CONFLICT` | Active bookings exist for this shuttle |

---

## 9. Booking APIs

### 9.1 Create Booking

| Attribute | Value |
|---|---|
| Method | `POST` |
| URL | `/api/v1/bookings` |
| Description | Creates a new seat reservation. Enforces FCFS, capacity, duplicate, and branch rules. |
| Access | Employee |

**Request Body**

```json
{
  "shuttleId": "1",
  "bookingDate": "2024-01-15"
}
```

**Success Response — 201 Created**

```json
{
  "success": true,
  "data": {
    "id": "101",
    "bookingReference": "BK-20240115-001",
    "employeeId": "EMP001",
    "shuttleId": "1",
    "bookingDate": "2024-01-15",
    "bookingStatus": "Confirmed",
    "onboardStatus": "Pending",
    "bookingTime": "2024-01-15T07:45:00.000Z"
  },
  "message": "Seat reserved successfully."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 409 | `DUPLICATE_BOOKING` | Employee already booked this trip |
| 422 | `SHUTTLE_FULL` | No seats available |
| 422 | `INVALID_SHUTTLE` | Shuttle disabled or departed |
| 422 | `BRANCH_MISMATCH` | Evening shuttle not from employee's branch |

---

### 9.2 Cancel Booking

| Attribute | Value |
|---|---|
| Method | `PATCH` |
| URL | `/api/v1/bookings/:id/cancel` |
| Description | Cancels a confirmed booking. Blocked after shuttle departure. Seat is immediately released. |
| Access | Employee (own booking), Admin |

**Request Body** — None

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "101",
    "bookingStatus": "Cancelled",
    "cancellationTime": "2024-01-15T08:00:00.000Z"
  },
  "message": "Booking cancelled successfully."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 404 | `NOT_FOUND` | Booking does not exist |
| 422 | `CANCELLATION_AFTER_DEPARTURE` | Shuttle has already departed |

---

### 9.3 Get Booking History

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/bookings` |
| Description | Returns all bookings for the authenticated employee. Supports filtering and pagination. |
| Access | Employee (own bookings), Admin (all bookings) |

**Query Parameters**

| Parameter | Type | Example |
|---|---|---|
| `employeeId` | string | `EMP001` |
| `bookingStatus` | string | `Confirmed` |
| `bookingDate` | string | `2024-01-15` |
| `_page` | number | `1` |
| `_limit` | number | `10` |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": [
    {
      "id": "101",
      "bookingReference": "BK-20240115-001",
      "shuttleId": "1",
      "bookingDate": "2024-01-15",
      "bookingStatus": "Confirmed",
      "onboardStatus": "Pending",
      "bookingTime": "2024-01-15T07:45:00.000Z"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 24, "totalPages": 3 }
}
```

---

### 9.4 Get Today's Booking

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/bookings/today` |
| Description | Returns the authenticated employee's active booking for today, if any. |
| Access | Employee |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "101",
    "bookingReference": "BK-20240115-001",
    "shuttleId": "1",
    "shuttle": {
      "shuttleNumber": "SH-M-001",
      "departureTime": "09:00",
      "source": "Raidurg Metro"
    },
    "bookingDate": "2024-01-15",
    "bookingStatus": "Confirmed",
    "onboardStatus": "Pending"
  }
}
```

---

## 10. Driver APIs

### 10.1 Get Passenger List

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/driver/shuttle/:shuttleId/passengers` |
| Description | Returns the full passenger list for the driver's assigned shuttle trip, including onboard status for each passenger. |
| Access | Driver (assigned shuttle only) |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "shuttleId": "1",
    "shuttleNumber": "SH-M-001",
    "departureTime": "09:00",
    "totalSeats": 12,
    "totalBooked": 9,
    "totalOnboarded": 4,
    "totalPending": 5,
    "passengers": [
      {
        "bookingId": "101",
        "employeeId": "EMP001",
        "employeeName": "John Doe",
        "onboardStatus": "Onboard"
      },
      {
        "bookingId": "102",
        "employeeId": "EMP002",
        "employeeName": "Jane Smith",
        "onboardStatus": "Pending"
      }
    ]
  }
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 403 | `FORBIDDEN` | Driver accessing a shuttle not assigned to them |
| 404 | `NOT_FOUND` | Shuttle does not exist |

---

### 10.2 Update Onboard Status

| Attribute | Value |
|---|---|
| Method | `PATCH` |
| URL | `/api/v1/bookings/:id/onboard` |
| Description | Marks a booking as Onboarded. Triggered when employee clicks the Onboard button. Cannot be reversed. Blocked after departure. |
| Access | Employee (own booking) |

**Request Body** — None

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "id": "101",
    "bookingStatus": "Confirmed",
    "onboardStatus": "Onboard"
  },
  "message": "You have been marked as onboarded."
}
```

**Error Responses**

| Status | Error Code | Scenario |
|---|---|---|
| 422 | `INVALID_ONBOARD` | No confirmed booking, already onboarded, or after departure |

---

## 11. Admin APIs

### 11.1 Dashboard Summary

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/admin/dashboard` |
| Description | Returns aggregated statistics for the admin dashboard — total bookings today, occupancy, cancellations, and active shuttles. |
| Access | Admin only |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "date": "2024-01-15",
    "totalBookingsToday": 87,
    "totalCancellationsToday": 5,
    "totalOnboardedToday": 42,
    "totalMissedToday": 3,
    "activeShuttles": 11,
    "totalBranches": 3,
    "occupancyByBranch": [
      { "branchId": "BR-VAM", "branchName": "VAM Towers", "booked": 34, "capacity": 48 },
      { "branchId": "BR-MAN", "branchName": "Mantri", "booked": 28, "capacity": 36 },
      { "branchId": "BR-PAL", "branchName": "Palnadu", "booked": 25, "capacity": 36 }
    ]
  }
}
```

---

### 11.2 Reports

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/admin/reports` |
| Description | Returns booking and occupancy report data filtered by date range, branch, or shuttle. |
| Access | Admin only |

**Query Parameters**

| Parameter | Type | Example |
|---|---|---|
| `reportType` | string | `daily-bookings`, `occupancy`, `boarded` |
| `fromDate` | string | `2024-01-01` |
| `toDate` | string | `2024-01-31` |
| `branchId` | string | `BR-VAM` |
| `shuttleId` | string | `1` |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "reportType": "daily-bookings",
    "fromDate": "2024-01-01",
    "toDate": "2024-01-31",
    "records": [
      { "date": "2024-01-01", "totalBookings": 72, "totalCancellations": 4, "totalOnboarded": 65 },
      { "date": "2024-01-02", "totalBookings": 80, "totalCancellations": 2, "totalOnboarded": 76 }
    ]
  }
}
```

---

### 11.3 Shuttle Occupancy

| Attribute | Value |
|---|---|
| Method | `GET` |
| URL | `/api/v1/admin/occupancy` |
| Description | Returns real-time seat occupancy for all shuttles or a specific shuttle. |
| Access | Admin only |

**Query Parameters**

| Parameter | Type | Example |
|---|---|---|
| `shuttleId` | string | `1` |
| `date` | string | `2024-01-15` |

**Success Response — 200 OK**

```json
{
  "success": true,
  "data": [
    {
      "shuttleId": "1",
      "shuttleNumber": "SH-M-001",
      "departureTime": "09:00",
      "totalSeats": 12,
      "bookedSeats": 10,
      "availableSeats": 2,
      "onboardedCount": 7,
      "pendingCount": 3,
      "occupancyPercent": 83
    }
  ]
}
```

---

## 12. Future API Considerations

| Enhancement | API Impact |
|---|---|
| Waiting List | New resource `/api/v1/waiting-list`. POST to join, PATCH to promote, DELETE to leave. |
| QR Code Boarding | New endpoint `POST /api/v1/bookings/:id/qr-scan` to validate and mark onboarded via QR. |
| Push Notifications | New resource `/api/v1/notifications`. GET for list, PATCH to mark read, preferences endpoint. |
| Live Shuttle Tracking | New WebSocket or polling endpoint `/api/v1/shuttles/:id/location` returning GPS coordinates. |
| Multiple Routes | Shuttle schema extended with `stops[]` array. Booking schema extended with `boardingStop`. |
| SSO Authentication | `/api/v1/auth/sso` endpoint for enterprise identity provider token exchange. |
| File Export | `GET /api/v1/admin/reports/export?format=csv` for downloadable report files. |

---

*Document Version: 1.0 | Status: Draft | Project: Shuttle Booking System*
