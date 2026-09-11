# DoorStep

> A full-stack on-demand home service booking and provider platform built with React, TypeScript, Node.js, Express, and MongoDB.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.9-47A248.svg)](https://mongoosejs.com/)

---

## Overview

**DoorStep** is an on-demand service marketplace designed to bridge the gap between homeowners seeking dependable home maintenance (electrical repairs, plumbing, sanitization, carpentry) and verified independent service professionals.

The platform provides a dual-interface experience:
* **Customers** can explore curated service catalogs, schedule appointments with preferred dates/times, view real-time booking statuses, and manage their service history.
* **Service Providers (Workers)** can register service specialties, manage custom pricing/durations, review incoming job requests, and confirm or complete assignments.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Client Application (React + TS)            │
│         Vite 5 · Tailwind CSS · React Router · Lucide   │
└────────────────────────────┬────────────────────────────┘
                             │  REST API Requests (JSON)
                             │  Bearer JWT Authorization
┌────────────────────────────▼────────────────────────────┐
│               Backend API (Node.js + Express)           │
│   Auth Middleware · CORS · Helmet · Morgan · Swagger    │
└───────────────┬─────────────────────────┬───────────────┘
                │                         │
     Mongoose Schema Mapping     Interactive Swagger Docs
                │                         │
┌───────────────▼─────────────────────────▼───────────────┐
│                   Database Layer (MongoDB)              │
│        Auth · Users (Embedded Bookings) · Workers ·     │
│                   Services · Contractors                │
└─────────────────────────────────────────────────────────┘
```

---

## Key Features

### 1. Role-Based Authentication & Access Control
* Dual registration paths for **Customers (`user`)** and **Service Providers (`worker`)**.
* Passwords securely hashed with salted **`bcrypt` (10 rounds)** before persistence.
* **JWT (JSON Web Tokens)** containing user ID and role claims for stateless, role-guarded endpoint access.
* Client-side **`AuthContext`** synchronizes authentication state across the navbar and dynamic views without manual browser reloads.

### 2. Dynamic Service Catalog & Discovery
* Public service catalog displaying title, description, transparent pricing (₹), and estimated duration.
* Real-time client-side search filtering by service name or description.
* Graceful fallback catalog handling for initial bootstrapping or offline development states.

### 3. Service Provider (Worker) Portal
* Dedicated management dashboard for service providers (`/worker-dashboard`).
* Create, update, and remove service offerings linked to the provider's account.
* Real-time inspection of assigned customer bookings.
* Status advancement workflow: **Pending** &rarr; **Confirmed (Accepted)** &rarr; **Completed**.

### 4. Customer Booking Workflow
* Direct booking interface (`/book/:id`) allowing customers to select appointment dates and designated time slots.
* Dynamic lookup connecting the booking to registered service providers.
* Centralized customer profile and booking management dashboard (`/profile`).
* Ability to cancel pending appointments or prune completed records from history.

### 5. Interactive API Documentation (OpenAPI 3.0 / Swagger)
* Integrated Swagger UI (`/api-docs`) documenting all routes, request bodies, query parameters, and Bearer authorization schemes.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18.3, TypeScript 5.5, Vite 5.4, Tailwind CSS 3.4, React Router 6.22, Lucide React |
| **Backend API** | Node.js, Express 4.21, Helmet (Security Headers), CORS, Morgan (HTTP Logging) |
| **Database & ODM** | MongoDB, Mongoose 8.9 |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`), `bcrypt` password hashing |
| **API Documentation** | Swagger UI Express 5.0, Swagger-JSDoc 6.2 (OpenAPI 3.0) |

---

## Repository Structure

```
Doorstep/
├── backend/
│   ├── controllers/            # Route controllers (Auth, Booking, Service, Profile)
│   │   ├── auth_controller.js
│   │   ├── booking_controller.js
│   │   ├── profile_controller.js
│   │   └── service_controller.js
│   ├── middleware/             # Role authorization middleware
│   │   └── auth.js
│   ├── models/                 # Mongoose data models
│   │   ├── Auth.js
│   │   ├── Contractor.js
│   │   ├── Service.js
│   │   ├── User.js
│   │   └── Worker.js
│   ├── routes/                 # Express routers with Swagger annotations
│   │   ├── auth_router.js
│   │   ├── booking_router.js
│   │   ├── profile_router.js
│   │   └── service_router.js
│   ├── utils/                  # JWT generation and verification
│   │   └── jwt.js
│   ├── .env.example            # Safe backend environment template
│   ├── app.js                  # Express application setup & Swagger config
│   ├── package.json
│   ├── package-lock.json
│   └── server.js               # Entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI components (Navbar, etc.)
│   │   │   └── Navbar.tsx
│   │   ├── config/             # API endpoints and client configuration
│   │   │   └── api.ts
│   │   ├── context/            # React AuthContext provider
│   │   │   └── AuthContext.tsx
│   │   ├── pages/              # Application views
│   │   │   ├── About.tsx
│   │   │   ├── BookService.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── SignUp.tsx
│   │   │   └── WorkerDashboard.tsx
│   │   ├── App.tsx             # Route declarations
│   │   ├── index.css           # Tailwind base styles
│   │   └── main.tsx            # Application mount
│   ├── .env.example            # Safe frontend environment template
│   ├── package.json
│   ├── package-lock.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── .env.example                # Unified environment reference
├── .gitignore                  # Security-first Git exclusion rules
├── LICENSE                     # MIT License
└── README.md
```

---

## API Endpoints Reference

### Authentication (`/api/auth`)
* `POST /api/auth/registerUser`: Register customer account.
* `POST /api/auth/registerWorker`: Register service provider account.
* `POST /api/auth/login`: Authenticate credentials, issues Bearer JWT.

### Services (`/api/service`)
* `GET /api/service/all`: Publicly view available active services.
* `GET /api/service/search?query={term}`: Case-insensitive search by service name.
* `GET /api/service/my`: Provider views services registered to their profile *(Worker token required)*.
* `POST /api/service/add`: Provider lists a new service *(Worker token required)*.
* `PUT /api/service/update/:id`: Update existing service details *(Owner Worker or Admin)*.
* `DELETE /api/service/delete/:id`: Delete a service *(Owner Worker or Admin)*.

### Bookings (`/api/booking`)
* `POST /api/booking/book/:id`: Customer schedules a service appointment *(User token required)*.
* `GET /api/booking/my-bookings`: Customer views appointment history *(User token required)*.
* `GET /api/booking/worker-bookings`: Provider views assigned customer jobs *(Worker token required)*.
* `PUT /api/booking/cancel/:id`: Customer cancels a pending booking *(User token required)*.
* `DELETE /api/booking/delete/:id`: Remove booking record *(User token required)*.
* `POST /api/booking/accept/:id`: Provider confirms pending job *(Worker token required)*.
* `POST /api/booking/complete/:id`: Provider marks job complete *(Worker token required)*.

### Profile (`/api/profile`)
* `GET /api/profile/my-user`: Customer profile details and populated bookings.
* `GET /api/profile/my`: Provider profile and populated service offerings.
* `POST /api/profile/update`: Safe role-aware profile update for either user or worker.

---

## Getting Started

### Prerequisites
* **Node.js** (v18.x or higher)
* **npm** (v9.x or higher)
* **MongoDB** (Local instance running at `mongodb://localhost:27017` or hosted MongoDB Atlas cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/Aashi0105/Doorstep.git
cd Doorstep
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
```

Edit `backend/.env` with your preferred configuration:
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/doorstep
JWT_SECRET=replace_with_a_secure_random_jwt_secret_at_least_32_characters
BASE_URL=http://localhost:4000/api
```

Start the API server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```
* Backend API: `http://localhost:4000`
* Swagger Documentation: `http://localhost:4000/api-docs`
* Health Check: `http://localhost:4000/api/health`

### 3. Frontend Setup
In a new terminal window:
```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
```

Start the Vite development server:
```bash
npm run dev
```
* Frontend Application: `http://localhost:5173`

---

## Security & Environment Guardrails

* **Zero Committed Secrets**: `.gitignore` strictly ignores `.env`, `*.local`, and OS/editor metadata.
* **Compromised Credential Safeguard**: Live database credentials discovered in prior local files have been purged and isolated. Sensitive credentials should always be supplied via local environment variables.
* **Input Sanitization**: Password comparisons and hashes run through salted bcrypt; JWT verification handles invalid/tampered tokens.

---

## Known Architecture Limitations & Roadmap

1. **Standalone Booking Collection**: Currently, customer bookings are stored as an embedded subdocument array within `User.bookings`. While sufficient for the current workload, scaling will benefit from migrating bookings into a dedicated top-level `Booking` collection with compound indexes on `{ workerId: 1, date: -1 }` and `{ userId: 1, date: -1 }`.
2. **Payment Gateway Integration**: Payment processing is currently simulated on booking confirmation. Future releases will integrate Razorpay or Stripe for upfront pre-authorization and milestone escrow.
3. **Real-time Notifications**: Real-time push updates via WebSockets or Server-Sent Events (SSE) for instant booking alerts to providers.
4. **Application Screenshots**: Real UI screenshots will be captured and placed in a `screenshots/` directory once live execution is performed in a host environment with Node.js installed.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Aashi**  
GitHub: [@Aashi0105](https://github.com/Aashi0105)
