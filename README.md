# StudioSpace

**StudioSpace** is a full-stack peer-to-peer creative studio marketplace where photographers, filmmakers, musicians, and podcasters can discover, book, and host hourly creative studio spaces.

---

## Live Links & Demo Account

- **Live Client (Frontend):** https://studiospace-client-blush.vercel.app
- **Live API (Backend):** https://studiospace-server-weld.vercel.app
- **Client Repository:** https://github.com/Mahathir003/studiospace-client
- **Server Repository:** https://github.com/Mahathir003/studiospace-server

### Demo Credentials

- **Email:** `demo@studiospace.com`
- **Password:** `Demo1234`

---

## Core Features

- **Studio Discovery & Filtering:** Browse creative studios by category (Photo Studios, Sound Stages, Podcast Rooms, Music Suites, Art Workshops), keyword search (title/location), and debounced API filtering.
- **Studio Details & Booking System:** Inspect gear checklists, capacity, pricing, host profile, and reviews. Reserve hourly slots with past-date validation, server-side total calculation, and conflict checking against confirmed bookings.
- **Authentication & Security:**
  - Email/password authentication and **Google OAuth 2.0** powered by **Better-Auth**.
  - First-party API proxying via Next.js rewrites (`/api/*`) so HTTP-only cookies work reliably in production.
  - `POST /api/jwt` verifies the active Better-Auth session before issuing an HTTP-only JWT cookie.
  - Role- and ownership-based access checks on studio edits/deletes and booking status transitions.
- **Host Dashboard (`/my-listings`):** Manage your listed studios (create with ImgBB upload, edit, delete) and review incoming booking requests (confirm, mark completed, or decline/cancel).
- **Guest Bookings (`/my-bookings`):** Track upcoming and past reservations and cancel pending requests.
- **Responsive Light/Dark UI:** Built with Next.js App Router, Tailwind CSS, shadcn/ui, and `next-themes`.

---

## Tech Stack

### Frontend (`studiospace-client`)

- **Framework:** Next.js (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui, Lucide Icons, Swiper
- **Auth Client:** Better-Auth React Client
- **Image Hosting:** ImgBB API
- **Deployment:** Vercel

### Backend (`studiospace-server`)

- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Database:** MongoDB Atlas (Native MongoDB Driver)
- **Auth:** Better-Auth, Google OAuth 2.0, HTTP-only JWT cookies
- **Deployment:** Vercel Serverless Functions

---

## API Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Health check (`{"status":"ok","message":"StudioSpace API is running"}`) |
| `ALL` | `/api/auth/*` | Public | Better-Auth endpoints (sign up, sign in, Google OAuth, session) |
| `POST` | `/api/jwt` | Session Required | Verifies Better-Auth session and issues HTTP-only JWT cookie |
| `POST` | `/api/logout` | Public | Clears the HTTP-only JWT cookie |
| `GET` | `/api/studios` | Public | List studios with optional `category`, `search`, and `limit` params |
| `GET` | `/api/studios/mine` | Protected | List studios owned by the authenticated user |
| `GET` | `/api/studios/:id` | Public | Fetch single studio details (`ownerEmail` visible only to owner) |
| `POST` | `/api/studios` | Protected | Create a validated studio listing owned by the caller |
| `PATCH` | `/api/studios/:id` | Owner Only | Update an existing studio listing |
| `DELETE` | `/api/studios/:id` | Owner Only | Delete an existing studio listing |
| `GET` | `/api/bookings` | Protected | Fetch bookings created by the authenticated user |
| `GET` | `/api/bookings/incoming` | Protected | Fetch incoming booking requests for studios owned by the caller |
| `POST` | `/api/bookings` | Protected | Create a pending booking with server-computed pricing and conflict checks |
| `PATCH` | `/api/bookings/:id` | Guest / Host | Cancel (guest/host), confirm, or complete (host only) a booking |

---

## Local Development Setup

### Prerequisites

- Node.js 20+
- MongoDB Atlas connection string
- Optional: Google Cloud OAuth 2.0 credentials (for Google sign-in)
- ImgBB API key (for image uploads)

### 1. Clone Both Repositories

```bash
git clone https://github.com/Mahathir003/studiospace-client.git
git clone https://github.com/Mahathir003/studiospace-server.git
```

### 2. Configure & Start the Backend (`studiospace-server`)

```bash
cd studiospace-server
cp .env.example .env
# Fill in MONGODB_URI, JWT_SECRET, BETTER_AUTH_SECRET, and optional Google OAuth keys
npm install
npm run seed   # Optional: seeds 6 sample studios if database is empty
npm run dev    # Runs on http://localhost:5000
```

### 3. Configure & Start the Frontend (`studiospace-client`)

```bash
cd studiospace-client
cp .env.example .env.local
# Fill in NEXT_PUBLIC_API_URL=http://localhost:5000 and NEXT_PUBLIC_IMGBB_API_KEY
npm install
npm run dev    # Runs on http://localhost:3000
```

### 4. Useful Scripts

```bash
# Client
npm run lint
npm run build

# Server
npm run build
npm run start
```
