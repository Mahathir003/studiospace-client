<div align="center">

# StudioSpace

**Discover, book, and host creative production spaces by the hour.**

A full-stack peer-to-peer marketplace for photography lofts, sound stages, podcast rooms, music suites, and art workshops — built with Next.js 16, React 19, Express 5, MongoDB Atlas, and Better-Auth.

<p>
  <a href="https://studiospace-client-blush.vercel.app"><strong>Live App</strong></a> &nbsp;·&nbsp;
  <a href="https://studiospace-server-weld.vercel.app"><strong>Live API</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/Mahathir003/studiospace-server"><strong>Server Repo</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Better--Auth-OAuth_2.0-111111?style=flat-square" alt="Better-Auth" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<br />

<img src="./docs/screenshots/hero-dark.jpg" alt="StudioSpace Hero Slider" width="100%" />

</div>

---

## Visual Tour

### Explore Studios — Light & Dark Themes

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/explore-light.jpg" alt="Explore Creative Studios in Light Mode" />
      <br />
      <sub><strong>Light Mode</strong> — Category pills &amp; debounced search</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/explore-dark.jpg" alt="Explore Creative Studios in Dark Mode" />
      <br />
      <sub><strong>Dark Mode</strong> — Responsive studio cards with ratings</sub>
    </td>
  </tr>
</table>

### Studio Details — Guest vs. Owner Views

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/studio-details-guest.png" alt="Studio Details Guest View" />
      <br />
      <sub><strong>Guest View</strong> — Host email hidden, instant booking CTA</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/studio-details-owner.png" alt="Studio Details Owner View" />
      <br />
      <sub><strong>Owner View</strong> — Recognizes owner &amp; switches to Edit Listing</sub>
    </td>
  </tr>
</table>

### Booking Flow & Reservation Management

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/booking-modal.jpg" alt="Reserve Studio Modal" />
      <br />
      <sub><strong>Reserve Modal</strong> — Live duration &amp; cost calculation</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/my-bookings.jpg" alt="My Bookings Page" />
      <br />
      <sub><strong>My Bookings</strong> — Confirmation toast &amp; live status badges</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/cancel-booking-modal.jpg" alt="Cancel Booking Modal" />
      <br />
      <sub><strong>Safe Cancellation</strong> — Confirmation modal for pending slots</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/edit-studio.jpg" alt="Update Studio Listing" />
      <br />
      <sub><strong>Host Management</strong> — Edit specs &amp; ImgBB cover uploads</sub>
    </td>
  </tr>
</table>

### Production Workflow & Trust Sections

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/how-it-works-dark.png" alt="How Booking Works" />
      <br />
      <sub><strong>How Booking Works</strong> — 4-step creator workflow</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/guarantee-footer-dark.png" alt="Host Guarantee and Footer" />
      <br />
      <sub><strong>Host Guarantee &amp; Footer</strong> — Clean navigation &amp; repo links</sub>
    </td>
  </tr>
</table>

---

## Core Features

| Area | Highlights |
| :--- | :--- |
| **Discovery & Filtering** | Browse by category (`Photo Studios`, `Sound Stages`, `Podcast Rooms`, `Music Suites`, `Art Workshops`) with debounced keyword search and URL-synced filters. |
| **Peer-to-Peer Booking** | Hourly slot selector with past-date rejection, authoritative server-side pricing, and double-booking conflict checks against confirmed reservations. |
| **Dual Guest & Host Role** | Every authenticated account can both book spaces (`/my-bookings`) and host spaces (`/my-listings`) with full CRUD and ImgBB cover image uploads. |
| **Host Booking Requests** | Review incoming reservations inside the Host Dashboard with live pending counts to **Confirm**, **Complete**, or **Decline** bookings. |
| **Authentication & Security** | Email/password & **Google OAuth 2.0** via Better-Auth, first-party Next.js API rewrites (`/api/*`), session-verified HTTP-only JWT cookies, and owner-only guards. |
| **UI & Polish** | Responsive light/dark theme (`next-themes`), skeleton loaders, toast feedback (`sonner`), error retry states, and Next.js 16 `cacheComponents` support. |

---

## Architecture

```mermaid
flowchart LR
    Browser["Browser<br/>(Next.js 16 Client)"] -->|"/api/*<br/>(First-Party Cookies)"| Proxy["Next.js Rewrites<br/>(next.config.ts)"]
    Proxy -->|"HTTPS"| API["Express 5 API<br/>(Vercel Serverless)"]
    API --> Auth["Better-Auth<br/>(Google OAuth + Email)"]
    API --> DB[("MongoDB Atlas<br/>studios · bookings · auth")]
    Browser -->|"Image Upload"| ImgBB["ImgBB API"]
```

All client API requests route through `/api/*` on the client origin so Better-Auth state/session cookies and the HTTP-only JWT cookie stay strictly **first-party** across production deployments.

---

## Demo Access

- **Email:** `demo@studiospace.com`
- **Password:** `Demo1234`

You can also sign in with **Google OAuth 2.0** or register any new account to create, edit, and manage your own studio listings and bookings.

---

## API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Health check (`{"status":"ok","message":"StudioSpace API is running"}`) |
| `ALL` | `/api/auth/*` | Public | Better-Auth endpoints (sign up, sign in, Google OAuth, session) |
| `POST` | `/api/jwt` | Session | Verifies Better-Auth session and issues HTTP-only JWT cookie |
| `POST` | `/api/logout` | Public | Clears the HTTP-only JWT cookie |
| `GET` | `/api/studios` | Public | List studios with optional `category`, `search`, and `limit` |
| `GET` | `/api/studios/mine` | Protected | Fetch studios owned by the authenticated user |
| `GET` | `/api/studios/:id` | Public | Single studio details (`ownerEmail` visible only to owner) |
| `POST` | `/api/studios` | Protected | Create a validated studio listing |
| `PATCH` | `/api/studios/:id` | Owner Only | Update a studio listing |
| `DELETE` | `/api/studios/:id` | Owner Only | Delete a studio listing |
| `GET` | `/api/bookings` | Protected | Fetch bookings created by the authenticated user |
| `GET` | `/api/bookings/incoming` | Protected | Fetch incoming booking requests for host-owned studios |
| `POST` | `/api/bookings` | Protected | Create a pending booking with conflict checking & server pricing |
| `PATCH` | `/api/bookings/:id` | Guest / Host | Cancel (guest/host), confirm, or complete (host only) |

---

## Local Development

### 1. Clone Both Repositories

```bash
git clone https://github.com/Mahathir003/studiospace-client.git
git clone https://github.com/Mahathir003/studiospace-server.git
```

### 2. Start the Backend (`studiospace-server`)

```bash
cd studiospace-server
cp .env.example .env
# Add MONGODB_URI, JWT_SECRET, BETTER_AUTH_SECRET, and optional Google OAuth keys
npm install
npm run seed   # Optional: seeds 6 sample studios if empty
npm run dev    # http://localhost:5000
```

### 3. Start the Frontend (`studiospace-client`)

```bash
cd studiospace-client
cp .env.example .env.local
# Add NEXT_PUBLIC_API_URL=http://localhost:5000 and NEXT_PUBLIC_IMGBB_API_KEY
npm install
npm run dev    # http://localhost:3000
```

### Scripts

```bash
# Client
npm run dev     # Local dev server
npm run lint    # ESLint checks
npm run build   # Production Next.js build

# Server
npm run dev     # Watch mode with tsx
npm run build   # Compile TypeScript to dist/
npm run start   # Run compiled server
npm run seed    # Seed sample studios
```

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Lucide Icons, Swiper, Sonner, `next-themes`
- **Backend:** Node.js, Express 5, TypeScript, MongoDB Atlas (Native Driver), Better-Auth, JSON Web Tokens, Cookie-Parser, CORS
- **Services & Hosting:** Vercel, Google OAuth 2.0, ImgBB API

---

<div align="center">
  <sub>Built by <a href="https://github.com/Mahathir003">Mahathir003</a> · <a href="https://studiospace-client-blush.vercel.app">Live Demo</a></sub>
</div>
