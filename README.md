# StudioSpace

**StudioSpace** is a full-stack peer-to-peer creative studio marketplace web application where creators, photographers, musicians, and podcasters can discover, book, and list creative studio spaces.

---

## Live Links & Demo Credentials

- **Live Client (Frontend):** [https://studiospace-client-blush.vercel.app](https://studiospace-client-blush.vercel.app)
- **Live API (Backend):** [https://studiospace-server-weld.vercel.app](https://studiospace-server-weld.vercel.app)
- **Client Repository:** [https://github.com/Mahathir003/studiospace-client](https://github.com/Mahathir003/studiospace-client)
- **Server Repository:** [https://github.com/Mahathir003/studiospace-server](https://github.com/Mahathir003/studiospace-server)

### Demo Account

- **Email:** `demo@studiospace.com`
- **Password:** `Demo1234`

---

## Core Features

- **Studio Discovery & Filtering:** Browse creative studios by category (Photography, Music & Recording, Podcast, Film & Video, Dance & Rehearsal), location, hourly rate, and search keywords.
- **Studio Details & Booking System:** View detailed studio specifications, equipment lists, amenities, host information, and real-time booking availability with date and duration selection.
- **Authentication & Security:**
  - Email & password registration and login powered by **Better-Auth**.
  - **Google OAuth 2.0** one-click social sign-in.
  - Protected routes and API endpoints secured via HTTP-only JWT cookies.
- **Host Studio Management (CRUD):** Authenticated users can list new studios with ImgBB image uploads, edit existing listings, and remove studios they own.
- **Booking & Wishlist Management:** Track upcoming and past studio reservations under **My Bookings**, cancel bookings, and save favorite spaces.
- **Responsive Modern UI:** Built with Next.js App Router and Tailwind CSS for seamless desktop, tablet, and mobile experiences.

---

## Tech Stack

### Frontend (`studiospace-client`)

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, Lucide Icons
- **Authentication Client:** Better-Auth React Client
- **Image Hosting:** ImgBB API
- **Deployment:** Vercel

### Backend (`studiospace-server`)

- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Database:** MongoDB Atlas (Native MongoDB Driver)
- **Authentication & Tokens:** Better-Auth, Google OAuth 2.0, JSON Web Tokens (`jsonwebtoken`), `cookie-parser`
- **Deployment:** Vercel Serverless Functions

---

## API Overview

| Method   | Endpoint            | Access    | Description                                                             |
| :------- | :------------------ | :-------- | :---------------------------------------------------------------------- |
| `GET`    | `/`                 | Public    | Health check (`{"status":"ok","message":"StudioSpace API is running"}`) |
| `ALL`    | `/api/auth/*`       | Public    | Better-Auth endpoints (sign up, sign in, Google OAuth, session)         |
| `POST`   | `/api/jwt`          | Public    | Issues HTTP-only JWT session cookie                                     |
| `POST`   | `/api/logout`       | Public    | Clears authentication cookies                                           |
| `GET`    | `/api/studios`      | Public    | Fetch all studios with optional search and category filters             |
| `GET`    | `/api/studios/:id`  | Public    | Fetch single studio details by ID                                       |
| `POST`   | `/api/studios`      | Protected | Create a new studio listing                                             |
| `PATCH`  | `/api/studios/:id`  | Protected | Update an existing studio listing                                       |
| `DELETE` | `/api/studios/:id`  | Protected | Delete a studio listing                                                 |
| `GET`    | `/api/bookings`     | Protected | Fetch bookings for the logged-in user                                   |
| `POST`   | `/api/bookings`     | Protected | Create a new studio booking                                             |
| `DELETE` | `/api/bookings/:id` | Protected | Cancel a booking                                                        |

---

## Local Development Setup

### Prerequisites

- Node.js 20+
- MongoDB Atlas connection string
- Google Cloud Console OAuth 2.0 credentials
- ImgBB API key

### 1. Clone Repositories

```bash
git clone [https://github.com/Mahathir003/studiospace-client.git](https://github.com/Mahathir003/studiospace-client.git)
git clone [https://github.com/Mahathir003/studiospace-server.git](https://github.com/Mahathir003/studiospace-server.git)
```
