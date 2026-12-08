# StudioSpace — Creative Production & Studio Booking Marketplace

**Live Client URL:** `https://your-studiospace-client.vercel.app`  
**Live Server API URL:** `https://your-studiospace-server.vercel.app`

StudioSpace is a full-stack marketplace connecting filmmakers, photographers, podcasters, musicians, and artists with hourly production workspaces and sound stages.

## Demo Credentials (For Evaluation)

- **Email:** `demo@studiospace.com`
- **Password:** `Demo1234`
  _(Register this test account once on the live deployment so evaluators can immediately sign in and test protected host/creator routes.)_

## Key Features

- **Workspace Discovery & Filtering:** Browse featured spaces on the landing page or filter all studios by discipline (`Photo Studios`, `Sound Stages`, `Podcast Rooms`, `Music Suites`, `Art Workshops`) and keyword search.
- **Host Studio Management (Full CRUD):** Authenticated hosts can list new spaces with imgbb cover image uploads, manage amenities, update pricing/specs, and delete listings with confirmation modals.
- **Hourly Booking & Double-Booking Prevention:** Interactive booking modal calculates shoot duration and cost dynamically while preventing overlapping reservations against confirmed time slots (`409 Conflict` validation).
- **Authentication & Reload-Safe Private Routes:** Powered by Better-Auth (Email/Password + Google OAuth) paired with `HttpOnly` JWT cookies.
- **Responsive Dark & Light Theme:** Built with Tailwind CSS and Shadcn UI components with persistent theme switching.

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Shadcn UI, Lucide Icons, Sonner
- **Backend:** Node.js, Express.js, TypeScript, MongoDB Atlas, Better-Auth, JSON Web Tokens (JWT)
