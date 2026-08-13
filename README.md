# Sona Hotel — Hotel Management System

A full-stack hotel management website, migrated from the original **Django + SQLite** project
to **React + Node.js/Express + MySQL**, while preserving the original content, features, and
hotel-management concept.

- **Frontend:** React 18 + Vite + Tailwind CSS + React Router + Axios
- **Backend:** Node.js + Express.js (MVC structure)
- **Database:** MySQL (via Sequelize ORM)
- **Auth:** JWT + bcrypt (protected admin routes)

---

## 1. What was migrated

The original Django project had two apps:

- **AdminApp** — 13 content models managed through a custom Django admin (slider, home-about,
  services, rooms, testimonials, blog/events, about-us, about-services, restaurants, videos,
  gallery, contact info, map link), each with save/edit/delete views and image uploads.
- **UserApp** — the public site (home, about, rooms, blog, contact) plus a contact form that
  saved messages to the database.

All of that has been rebuilt as a REST API + React SPA:

| Original (Django)                          | New (Node/React)                                   |
|---------------------------------------------|------------------------------------------------------|
| `AdminApp` models + views + templates        | Sequelize models + generic CRUD controller/route factory + `/api/content/*` |
| `UserApp` models + views + templates          | `ContactMessage` model + `/api/contact`             |
| Django admin session auth                    | JWT-based `AdminUser` auth (`/api/auth/login`)      |
| `ImageField(upload_to="static/")`            | Multer file uploads served from `/uploads`          |
| SQLite `db.sqlite3`                          | MySQL (`database.sql`)                              |
| Server-rendered HTML templates                | React + Vite SPA, Tailwind CSS                      |

**Bonus feature added:** a simple room **booking** system (guests submit a booking request from
a room's page; admins manage/confirm/cancel it from the dashboard) — a natural extension of the
existing "Rooms" concept that the brief allowed for ("Bookings if present").

**Data migration:** the actual content rows and 17 images from your original `db.sqlite3` /
`static/` folder were extracted and are pre-loaded by the seed script (see below), so the new
site launches with your real hotel content, not placeholder data.

---

## 2. Project structure

```
hotel-management/
├── backend/
│   ├── config/db.js              # Sequelize/MySQL connection
│   ├── controllers/              # authController, contactController, bookingController
│   ├── models/index.js           # all Sequelize models
│   ├── middleware/                # auth (JWT), upload (multer), errorHandler
│   ├── routes/                   # authRoutes, contentRoutes, contactRoutes, bookingRoutes
│   ├── utils/                    # crudFactory + routeFactory (generic CRUD for content models)
│   ├── seed/                     # seed.js + seed_data.json (default admin + migrated content)
│   ├── uploads/                  # migrated images + future admin uploads
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/           # Navbar, Footer, Loader, ImageUploadField, etc.
│   │   ├── pages/public/         # Home, About, Rooms, RoomDetails, Blog, Contact
│   │   ├── pages/admin/          # Login, Dashboard, AdminCrudPage (generic), Bookings, Messages
│   │   ├── layouts/              # PublicLayout, AdminLayout
│   │   ├── context/, hooks/      # AuthContext, useAuth
│   │   ├── services/             # axios instance + REST resource helpers
│   │   └── App.jsx
│   ├── package.json
│   └── .env.example
│
├── database.sql
└── README.md
```

---

## 3. Prerequisites

- Node.js 18+ and npm
- MySQL 8+ (or MariaDB) running locally or accessible remotely

---

## 4. Database setup

1. Create the database using the provided schema:

   ```bash
   mysql -u root -p < database.sql
   ```

   This creates a `hotel_management` database with all required tables. (The backend also
   auto-creates any missing tables on startup via `sequelize.sync()`, so this step is optional
   but recommended.)

2. You do **not** need to insert data manually — the seed script in step 6 below imports the
   original hotel content and creates the default admin account.

---

## 5. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your real MySQL credentials:

```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hotel_management

JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=1d

ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@hotel.com
ADMIN_PASSWORD=Admin@123
```

Run the seed script once (creates the default admin + imports the original hotel content/images):

```bash
npm run seed
```

Start the backend:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start        # plain node
```

Backend runs at: **http://localhost:5000**
Health check: `GET http://localhost:5000/api/health`

---

## 6. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

`frontend/.env` should contain:

```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 7. Admin login

Default admin credentials (created by `npm run seed`, using the values from `backend/.env`):

- **URL:** http://localhost:5173/admin/login
- **Username:** `admin`
- **Password:** `Admin@123`

**Change this password / create your own admin after first login.** You can create an
additional admin via `POST /api/auth/register` (requires being logged in already, i.e. sending
a valid `Authorization: Bearer <token>` header) — there is intentionally no public self-signup
endpoint for admin accounts.

---

## 8. API overview

All routes are prefixed with `/api`.

| Method | Route                          | Access  | Description                          |
|--------|---------------------------------|---------|---------------------------------------|
| POST   | `/auth/login`                   | Public  | Admin login, returns JWT              |
| GET    | `/auth/me`                      | Private | Current admin profile                 |
| POST   | `/auth/register`                | Private | Create another admin                  |
| GET/POST/PUT/DELETE | `/content/sliders`, `/content/home-about`, `/content/services`, `/content/rooms`, `/content/testimonials`, `/content/blog-events`, `/content/about-us`, `/content/about-services`, `/content/restaurants`, `/content/videos`, `/content/gallery`, `/content/info`, `/content/map` | GET public, write Private | Standard CRUD per content type |
| GET    | `/content/home-summary`         | Public  | Aggregated data for the Home page     |
| GET    | `/content/about-summary`        | Public  | Aggregated data for the About page    |
| GET    | `/content/contact-summary`      | Public  | Aggregated data for the Contact page  |
| POST   | `/contact`                      | Public  | Submit the contact form               |
| GET/DELETE | `/contact`, `/contact/:id`  | Private | View / delete enquiries               |
| POST   | `/bookings`                     | Public  | Submit a room booking request         |
| GET/PUT/DELETE | `/bookings`, `/bookings/:id` | Private | Manage bookings                     |

Uploaded images are served statically from `/uploads/<filename>`.

---

## 9. Notes on the migration

- The generic CRUD factory (`backend/utils/crudFactory.js` + `routeFactory.js`) and the generic
  `AdminCrudPage.jsx` component (driven by `frontend/src/pages/admin/crudConfig.js`) mirror the
  repetitive save/edit/delete pattern seen across the original Django `AdminApp` views —
  implemented once instead of 13 near-identical times, on both ends.
- Field names were cleaned up in the new schema (e.g. `slider_discription` → `description`,
  `blog_event_tital` → `title`) — the data and functionality are unchanged, only the naming.
- The original project's admin dashboard theme (Bootstrap admin template) has been replaced with
  a custom-designed React admin panel; the public site has been redesigned with a cohesive
  forest-green/gold/ivory hospitality theme rather than copying the original template 1:1, per
  the "modern, professional, attractive" requirement — while keeping the same pages, sections,
  and content types.

---

## 10. Production build

```bash
cd frontend
npm run build
```

This outputs static files to `frontend/dist/`, which can be served by any static host or by
Express itself (not wired up by default, since local dev typically runs frontend and backend
as separate servers).
