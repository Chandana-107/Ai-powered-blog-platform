# Lumina — AI-Powered Blog Platform

Lumina is a modern, full-stack role-based blog platform built with **Next.js, React, Node.js, Express, JWT, bcrypt, and an in-memory local datastore**. It supports public story reading, authentication, publisher workflows, viewer engagement, and administrator moderation.

<p align="center">
  <img src="docs/screenshots/home.png" alt="Lumina public home page" width="900">
</p>

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [User Roles](#user-roles)
- [Demo Accounts](#demo-accounts)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Application Routes](#application-routes)
- [API Reference](#api-reference)
- [Role Permissions](#role-permissions)
- [Data and Persistence](#data-and-persistence)
- [Security](#security)
- [Validation and Testing](#validation-and-testing)
- [Troubleshooting](#troubleshooting)
- [Production Roadmap](#production-roadmap)
- [Documentation](#documentation)

## Features

### Public Experience

- Responsive editorial landing page
- Public story feed
- Story titles, content, authors, dates, likes, and comments
- Direct links to authentication and viewer experiences

### Authentication

- Login and registration interface
- Email and password validation
- bcrypt password hashing
- JWT bearer-token authentication
- Seven-day session duration
- Browser local-storage session persistence
- Automatic role-based redirects after login

### Admin

- Dedicated admin dashboard
- Published-story overview
- Total-like and comment statistics
- Protected delete action
- Confirmation before deleting a story

### Publisher

- Dedicated publisher workspace
- Publish title and story content
- 3–120 character title validation
- 10–5000 character content validation
- Recent-story preview
- Story author automatically assigned from the signed-in account

### Viewer

- Dedicated viewer feed
- Like and unlike stories
- Add comments
- One like per authenticated account per story
- 2–500 character comment validation

### Engineering Experience

- Protected backend endpoints
- Frontend and backend role enforcement
- Consistent success and error JSON responses
- Health check endpoint
- 404 and global server error handling
- CORS configuration
- 1 MB JSON request limit
- Production Next.js build support

## Screenshots

### Authentication

The authentication page supports account registration and sign-in, plus quick demo access for all three roles.

<p align="center">
  <img src="docs/screenshots/auth.png" alt="Lumina authentication page" width="900">
</p>

### Viewer Workspace

Viewers can read stories, like or unlike posts, and participate in discussions.

<p align="center">
  <img src="docs/screenshots/viewer.png" alt="Lumina viewer dashboard" width="900">
</p>

### Publisher Workspace

Publishers can create complete stories in a dedicated publishing interface.

<p align="center">
  <img src="docs/screenshots/publisher.png" alt="Lumina publisher dashboard" width="900">
</p>

### Admin Workspace

Administrators can monitor engagement and delete stories through protected controls.

<p align="center">
  <img src="docs/screenshots/admin.png" alt="Lumina admin dashboard" width="900">
</p>

## User Roles

| Role | Access | Main Permissions |
|---|---|---|
| Admin | `/admin` | Delete any story and view content statistics |
| Publisher | `/publisher` | Publish stories and view the story feed |
| Viewer | `/viewer` | Read stories, like or unlike, and comment |
| Guest | `/` and `/auth` | Browse the public landing page and authenticate |

Newly registered accounts receive the **Viewer** role. Publisher and Admin roles are intended to be assigned through a controlled account-management process or development seed data.

## Demo Accounts

Use these accounts to explore all workflows immediately:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@lumina.com` | `Admin123!` |
| Publisher | `publisher@lumina.com` | `Publisher123!` |
| Viewer | `viewer@lumina.com` | `Viewer123!` |

Demo accounts are seeded when the backend starts.

## Technology Stack

### Frontend

- Next.js 13.4
- React 18.2
- Axios
- styled-jsx
- Browser local storage

### Backend

- Node.js
- Express
- JWT
- bcryptjs
- CORS
- dotenv
- Mongoose dependency for MongoDB deployments

### Development and Hosting

- npm
- Windows PowerShell or VS Code terminal
- Local development ports:
  - Frontend: `3000`
  - Backend: `5000`

## Project Structure

```text
AI-Powered Blog Platform/
├── README.md
├── PROJECT_DOCUMENTATION.md
├── .gitignore
├── docs/
│   └── screenshots/
│       ├── home.png
│       ├── auth.png
│       ├── viewer.png
│       ├── publisher.png
│       └── admin.png
└── backend/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    ├── .env
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── User.js
    │   └── Blog.js
    ├── routes/
    │   ├── auth.js
    │   └── blog.js
    └── frontend/
        ├── package.json
        ├── package-lock.json
        ├── .env.local
        ├── components/
        │   └── SessionContext.js
        └── pages/
            ├── index.js
            ├── _app.js
            ├── auth.js
            ├── viewer.js
            ├── publisher.js
            └── admin.js
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- Git
- A modern browser

Check installed tools:

```powershell
node --version
npm --version
git --version
```

### 1. Clone the Repository

```powershell
cd "C:\Users\chand\OneDrive\Desktop"
git clone https://github.com/Chandana-107/Ai-powered-blog-platform.git
cd "Ai-powered-blog-platform"
```

### 2. Install Backend Dependencies

```powershell
cd backend
npm install
```

### 3. Configure the Backend

Create or update `backend/.env`:

```env
JWT_SECRET=replace_this_with_a_long_random_secret
MONGO_URI=
FRONTEND_URL=http://localhost:3000
PORT=5000
```

If `MONGO_URI` is empty or contains a placeholder, Lumina uses the built-in in-memory datastore.

### 4. Start the Backend

```powershell
npm start
```

Backend health check:

```text
http://localhost:5000/api/health
```

### 5. Install Frontend Dependencies

Open a second terminal:

```powershell
cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend\frontend"
npm install
```

### 6. Configure the Frontend

Create or update `backend/frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 7. Start the Frontend

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

### 8. Production Frontend Build

```powershell
npm run build
npm start
```

## Environment Variables

### Backend

| Variable | Required | Description | Example |
|---|---|---|---|
| `JWT_SECRET` | Recommended | Used to sign and verify JWT tokens | Long random secret |
| `MONGO_URI` | Optional | MongoDB connection string | `mongodb://localhost:27017/lumina` |
| `FRONTEND_URL` | Optional | Allowed frontend origin | `http://localhost:3000` |
| `PORT` | Optional | Backend server port | `5000` |

### Frontend

| Variable | Required | Description | Example |
|---|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Lumina backend URL | `http://localhost:5000` |

Environment files are excluded from Git through `.gitignore`.

## Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Public landing page and story feed |
| `/auth` | Public | Login and registration |
| `/viewer` | Viewer/Admin/Publisher session | Read, like, and comment |
| `/publisher` | Publisher or Admin | Publish stories |
| `/admin` | Admin only | Manage and delete stories |

Frontend guards improve navigation, but backend JWT and role checks remain the authoritative security boundary.

## API Reference

Base URL:

```text
http://localhost:5000
```

### Health

```http
GET /api/health
```

Example response:

```json
{
  "success": true,
  "status": "ok",
  "service": "lumina-blog-api",
  "timestamp": "2026-11-27T12:00:00.000Z"
}
```

### Register

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "username": "New Reader",
  "email": "reader@example.com",
  "password": "Password123!"
}
```

New accounts receive the Viewer role.

### Login

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "viewer@lumina.com",
  "password": "Viewer123!"
}
```

Response includes the JWT, account ID, username, email, and role.

### Get Stories

```http
GET /api/blogs
```

### Publish a Story

```http
POST /api/blogs
Authorization: Bearer <publisher-or-admin-token>
Content-Type: application/json
```

```json
{
  "title": "A thoughtful engineering update",
  "content": "The complete story content goes here."
}
```

- Title: 3–120 characters
- Content: 10–5000 characters

### Delete a Story

```http
DELETE /api/blogs/:id
Authorization: Bearer <admin-token>
```

### Like or Unlike a Story

```http
POST /api/blogs/:id/like
Authorization: Bearer <authenticated-token>
```

Calling this endpoint again as the same account toggles the like off.

### Add a Comment

```http
POST /api/blogs/:id/comments
Authorization: Bearer <authenticated-token>
Content-Type: application/json
```

```json
{
  "text": "This is a thoughtful comment."
}
```

- Comment: 2–500 characters

## Role Permissions

| Action | Guest | Viewer | Publisher | Admin |
|---|---:|---:|---:|---:|
| Browse public stories | Yes | Yes | Yes | Yes |
| Register | Yes | — | — | — |
| Like/unlike | No | Yes | Yes | Yes |
| Comment | No | Yes | Yes | Yes |
| Publish | No | No | Yes | Yes |
| Delete | No | No | No | Yes |

## Data and Persistence

The current local implementation uses process-memory arrays for users and stories.

### Characteristics

- Fast setup without external database credentials
- Backend restart clears published stories and newly registered accounts
- Demo accounts and the welcome post are restored on startup
- Suitable for local demonstration and development

### MongoDB Production Migration

The project is structured around Mongoose-compatible model methods. For persistent storage:

1. Create a MongoDB database.
2. Set `MONGO_URI` in `backend/.env`.
3. Replace the in-memory arrays with Mongoose schemas and database operations.
4. Add indexes, relationships, timestamps, and migrations.

## Security

Current protections include:

- bcrypt password hashing
- JWT authentication
- Server-side role authorization
- Story and comment length validation
- CORS origin configuration
- JSON payload limit
- Disabled Express `x-powered-by` header
- Frontend route guards
- Ignored `.env` and local environment files

Before production, add:

- A strong random JWT secret stored outside source control
- HTTPS/TLS
- Secure HTTP-only cookies or short-lived token rotation
- Refresh tokens
- Rate limiting
- Account email verification
- Password reset
- CSRF protection
- Persistent database
- Audit logs
- Story and comment moderation
- Automated security testing

## Validation and Testing

The project was validated with:

- Next.js production build
- HTTP checks for all frontend routes
- Backend health endpoint check
- Admin login test
- Publisher login test
- Viewer login test
- Viewer publish denial test
- Publisher publish success test
- Viewer like test
- Viewer comment test
- Admin delete test

Run the Next.js production build:

```powershell
cd backend/frontend
npm run build
```

## Troubleshooting

### Backend will not start

- Confirm `node` is installed.
- Confirm the backend port is free.
- Run `npm install` inside `backend`.
- Confirm the backend process is on port `5000`.

### Frontend cannot connect to the API

- Confirm `NEXT_PUBLIC_API_URL=http://localhost:5000`.
- Confirm `http://localhost:5000/api/health` returns a success response.
- Restart Next.js after changing `.env.local`.

### Permission denied

- Sign out and sign in with the correct role.
- Confirm the backend is receiving `Authorization: Bearer <token>`.

### Data disappeared

The in-memory datastore resets when the backend restarts.

### Port already in use

Find or stop conflicting Node processes, or change the frontend and backend ports consistently.

### Frontend cache issue

Remove the Next.js build directory and restart:

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

## Production Roadmap

Recommended improvements:

- Durable MongoDB or PostgreSQL storage
- Rich-text article editor
- Categories and tags
- Search and pagination
- Publisher draft workflow
- Comment moderation
- Image uploads
- Profile pages
- Password reset and email verification
- Admin account management
- Audit history
- Docker and Docker Compose
- Automated unit, integration, and end-to-end tests
- GitHub Actions CI/CD
- Cloud deployment

## Documentation

For comprehensive setup, architecture, API, security, role workflows, and troubleshooting details, see:

- [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md)

## License

Add a license suitable for your intended use before public distribution.
