# Product — Shuttle Booking System

## Purpose

A web-based application that replaces a manual, paper-based shuttle token process with a digital, self-service seat reservation platform for company-operated shuttle services.

Employees reserve seats on morning pick-up shuttles (from Raidurg Metro Station) and evening drop-off shuttles (from individual office branches). The system enforces a transparent, time-stamped, first-come-first-served booking model.

## Key Features

### Employee
- Browse morning and evening shuttles with real-time seat availability
- Reserve and cancel seats (first-come-first-served, time-stamped)
- Confirm boarding via an **Onboard** action when entering the shuttle
- View active booking status and full booking history
- Receive booking confirmation on successful reservation

### Driver
- View full passenger list for their assigned trip
- Monitor real-time onboard count vs. total booked
- Track pending passengers who have not yet boarded

### Admin
- Create, update, and delete shuttle records
- Configure departure timings, seat capacity, and branch assignments
- View all bookings across employees, shuttles, and branches
- Monitor real-time seat occupancy and generate operational reports

## Shuttle Operations

| Type    | Origin                  | Times              | Frequency    | Capacity | Branch-specific |
|---------|-------------------------|--------------------|--------------|----------|-----------------|
| Morning | Raidurg Metro Station   | 9:00 AM – 11:30 AM | Every 15 min | 12 seats | No              |
| Evening | Office branch           | 6:30 PM – 9:00 PM  | Every 15 min | 12 seats | Yes             |

## Office Branches
- VAM Towers
- Mantri
- Palnadu

## Target Users
- **Employees** — primary end users managing their own reservations
- **Drivers** — shuttle operators tracking passenger boarding
- **Admins** — operations managers with full system control

## Value Proposition
- Eliminates manual token registers and queue management
- Prevents overbooking with real-time seat availability
- Enforces fair, time-stamped booking order
- Provides digital records for reporting and capacity planning
- Architecture designed for future React Native mobile port and production backend integration
