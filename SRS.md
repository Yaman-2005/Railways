# Software Requirements Specification (SRS)
## Railway Reservation System

## 1. Introduction

### 1.1 Purpose
This document defines the software requirements for the **Railway Reservation System**, a full-stack web application for train reservation management.

**Target audience:**
- Product owners and project evaluators
- Frontend and backend developers
- QA/test engineers
- Database designers
- Future maintainers of the project

The purpose is to provide a clear, testable baseline of what the current system in this repository does and what boundaries apply.

### 1.2 Document Conventions
- Requirements are written using unique IDs for traceability.
  - Functional requirements: `FR-<number>`
  - System features: `SF-<number>`
- API endpoints are represented as `METHOD /path`.
- User roles are represented exactly as implemented values:
  - `passenger`
  - `train_official`
  - `crm_official`
- Reservation statuses are represented exactly as implemented values:
  - `confirmed`, `pending`, `cancelled`, `waitlisted`
- Payment types are represented exactly as implemented values:
  - `credit_card`, `crm_account`

### 1.3 Project Scope
The Railway Reservation System enables role-based train booking and operations management through a React frontend and an Express + SQLite backend.

**In-scope capabilities (current version):**
- User registration, login, logout, and session-based authentication
- Passenger operations: schedule search, reservation creation, reservation cancellation, balance view, and payment
- Official operations: add/drop trains and view operational reports
- CRM-only operations: revenue reporting
- Automatic waitlist entry when seats are unavailable
- Simple dashboard-based UX for different roles

**Project boundaries:**
- Session storage is in-memory and not distributed/persistent across backend restarts
- Credentials are validated directly from stored values (no external identity provider)
- Payment validation is simulated (no real payment gateway integration)
- SQLite is used as the local database backend

**Primary user base:**
- Railway passengers booking tickets
- Train operations officials managing train inventory
- CRM officials managing reporting and revenue oversight

**Expected benefits/goals:**
- Centralized reservation workflow
- Enforced role-based access control
- Improved visibility into occupancy and revenue
- Faster manual testing via seed data and lightweight setup

**Features for future releases (recommended):**
- Persistent/distributed sessions (e.g., Redis)
- Password hashing and stronger auth/security controls
- Real payment gateway integration
- Notification system for waitlist promotion and payment status
- Audit logging and analytics export

### 1.4 References
- Project overview and feature list: `README.md`
- Setup and execution flow: `QUICKSTART.md`
- Backend server bootstrap and route registration: `backend/server.js`
- Database schema initialization: `backend/db/init.js`
- Authentication and authorization middleware: `backend/middleware/auth.js`
- Frontend routes and role-based navigation: `frontend/src/App.jsx`
- External technologies:
  - React: https://react.dev/
  - Express: https://expressjs.com/
  - SQLite: https://www.sqlite.org/
  - Vite: https://vitejs.dev/

---

## 2. System Description
The system is a client-server web application consisting of:

- **Frontend:** React SPA with role-aware routes and pages for passengers and officials
- **Backend:** Express REST API with modular routes (`auth`, `trains`, `reservations`, `billing`, `reports`)
- **Database:** SQLite with tables for users, sessions, trains, reservations, payments, and waitlist

### 2.1 Existing vs Proposed
This repository represents the implemented baseline system.
- Existing baseline: role-based reservation platform with operational and revenue reporting
- Proposed evolution: improved production readiness (security, session persistence, payment gateway, and observability)

### 2.2 Business and User Context
- **Passengers** interact with availability, booking, and payment workflows.
- **Train officials** manage train records and reservation activity reporting.
- **CRM officials** have all train official privileges and additional revenue report access.

### 2.3 High-Level Architecture
1. User authenticates and receives session ID.
2. Session ID is sent via `X-Session-Id` for protected endpoints.
3. Role middleware validates authorization.
4. Domain models perform DB operations and return responses.
5. Frontend renders role-specific dashboard and feature pages.

---

## 3. Functional Requirements

### 3.1 System Features

#### 3.1.1 System Feature 1 — Reservation & Passenger Self-Service (`SF-1`)
Enable passengers to discover trains, book tickets, manage reservations, and settle dues.

**Requirements:**
- **FR-1:** System shall allow new user registration with role selection among supported roles.
- **FR-2:** System shall authenticate users and issue a session identifier on successful login.
- **FR-3:** System shall allow passengers to search train schedules by origin, destination, and date.
- **FR-4:** System shall allow passengers to create reservations with ticket quantity input.
- **FR-5:** System shall automatically place a passenger on waitlist when no seats are available.
- **FR-6:** System shall allow passengers to cancel their own reservations.
- **FR-7:** System shall adjust account balance on reservation and cancellation workflows.
- **FR-8:** System shall allow passengers to view balance summary, reservation dues, and payment history.
- **FR-9:** System shall support payment submission using `credit_card` or `crm_account` types.
- **FR-10:** System shall allow only authenticated passengers to access passenger-only endpoints.

#### 3.1.2 System Feature 2 — Operations, Reporting & Administration (`SF-2`)
Enable train/CRM officials to maintain train data and monitor reservation and revenue metrics.

**Requirements:**
- **FR-11:** System shall allow train officials and CRM officials to add train schedules.
- **FR-12:** System shall allow train officials and CRM officials to drop trains.
- **FR-13:** System shall provide a reservations-by-train report with occupancy-related fields.
- **FR-14:** System shall provide train-level reservation and waitlist details.
- **FR-15:** System shall provide revenue reporting only to CRM officials.
- **FR-16:** System shall enforce role-based authorization for all protected official endpoints.

### 3.2 Supporting Requirement Notes
- Session validity is limited to 24 hours from login.
- Protected routes depend on `X-Session-Id` (or cookie fallback).
- Reservation states and payment states are constrained to known values in the database schema.
- API design follows JSON request/response interactions suitable for SPA consumption.
