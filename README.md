<div align="center">

<a href="https://studiospace-client-blush.vercel.app">
  <img src="./docs/readme/01-hero.png" width="100%" alt="StudioSpace — Full-Stack Creative Marketplace" />
</a><br /><img src="./docs/readme/02-discovery.png" width="100%" alt="02 / 06 — Explore Creative Studios in Light and Dark Themes" /><br /><img src="./docs/readme/03-role-views.png" width="100%" alt="03 / 06 — Studio Details: Guest vs. Owner Views" /><br /><img src="./docs/readme/04-booking.png" width="100%" alt="04 / 06 — Reserve Modal and Booking Management" /><br /><img src="./docs/readme/05-workflow-security.png" width="100%" alt="05 / 06 — Booking Flow and Hardened API Headers" /><br /><a href="https://studiospace-client-blush.vercel.app">
  <img src="./docs/readme/06-summary.png" width="100%" alt="06 / 06 — Technical Summary and Links" />
</a>

</div>

<br />

<p align="center">
  <a href="https://studiospace-client-blush.vercel.app"><strong>Live App</strong></a> &nbsp;·&nbsp;
  <a href="https://studiospace-server-weld.vercel.app"><strong>Live API</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/Mahathir003/studiospace-client"><strong>Client Repo</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/Mahathir003/studiospace-server"><strong>Server Repo</strong></a>
</p>

<details>
<summary><strong>Demo Access</strong></summary>

<br />

- **Email:** `demo@studiospace.com`
- **Password:** `Demo1234`
- Or sign in directly with **Google OAuth 2.0**.

</details>

<details>
<summary><strong>API Reference (14 Endpoints)</strong></summary>

<br />

| Method   | Endpoint                 | Access       | Description                                                             |
| :------- | :----------------------- | :----------- | :---------------------------------------------------------------------- |
| `GET`    | `/`                      | Public       | Health check (`{"status":"ok","message":"StudioSpace API is running"}`) |
| `ALL`    | `/api/auth/*`            | Public       | Better-Auth endpoints (sign up, sign in, Google OAuth, session)         |
| `POST`   | `/api/jwt`               | Session      | Verifies Better-Auth session and issues HTTP-only JWT cookie            |
| `POST`   | `/api/logout`            | Public       | Clears the HTTP-only JWT cookie                                         |
| `GET`    | `/api/studios`           | Public       | List studios with optional `category`, `search`, and `limit`            |
| `GET`    | `/api/studios/mine`      | Protected    | Fetch studios owned by the authenticated user                           |
| `GET`    | `/api/studios/:id`       | Public       | Single studio details (`ownerEmail` visible only to owner)              |
| `POST`   | `/api/studios`           | Protected    | Create a validated studio listing                                       |
| `PATCH`  | `/api/studios/:id`       | Owner Only   | Update a studio listing                                                 |
| `DELETE` | `/api/studios/:id`       | Owner Only   | Delete a studio listing                                                 |
| `GET`    | `/api/bookings`          | Protected    | Fetch bookings created by the authenticated user                        |
| `GET`    | `/api/bookings/incoming` | Protected    | Fetch incoming booking requests for host-owned studios                  |
| `POST`   | `/api/bookings`          | Protected    | Create a pending booking with conflict checking &amp; server pricing    |
| `PATCH`  | `/api/bookings/:id`      | Guest / Host | Cancel (guest/host), confirm, or complete (host only)                   |

</details>

<details>
<summary><strong>Local Development Setup</strong></summary>

<br />

```bash
# Clone both repositories
git clone https://github.com/Mahathir003/studiospace-client.git
git clone https://github.com/Mahathir003/studiospace-server.git

# Backend (http://localhost:5000)
cd studiospace-server
cp .env.example .env
npm install
npm run seed   # Optional: seeds 6 sample studios
npm run dev

# Frontend (http://localhost:3000)
cd ../studiospace-client
cp .env.example .env.local
npm install
npm run dev
```

</details>
