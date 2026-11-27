# Lumina AI-Powered Blog Platform — Complete Documentation

## 1. Project Overview
Lumina is a full-stack role-based blog platform built with Next.js and React on the frontend and Node.js, Express, JWT, bcrypt, and Mongoose-compatible models on the backend.

The platform supports:
- Public story browsing
- Email/password authentication
- Three authorization roles: Admin, Publisher, Viewer
- Publishing, deleting, liking, and commenting
- Responsive role-specific dashboards
- An in-memory local data store for immediate use
- Optional MongoDB support through `MONGO_URI`

## 2. Technology Stack

### Frontend
- Next.js 13.4
- React 18.2
- Axios
- CSS-in-JS through styled JSX
- Browser local storage for session persistence

### Backend
- Node.js
- Express 4
- JSON Web Tokens
- bcryptjs password hashing
- CORS
- dotenv
- Mongoose installed for MongoDB deployments

## 3. Project Structure

- `backend/server.js` — Express application startup and middleware
- `backend/routes/auth.js` — registration and login APIs
- `backend/routes/blog.js` — story, like, comment, and delete APIs
- `backend/middleware/auth.js` — JWT and role authorization middleware
- `backend/models/User.js` — in-memory user accounts and demo accounts
- `backend/models/Blog.js` — stories, likes, and comments
- `backend/.env` — backend environment settings
- `backend/frontend/pages/index.js` — public landing/feed page
- `backend/frontend/pages/auth.js` — login and registration page
- `backend/frontend/pages/viewer.js` — viewer workspace
- `backend/frontend/pages/publisher.js` — publisher workspace
- `backend/frontend/pages/admin.js` — admin management workspace
- `backend/frontend/components/SessionContext.js` — browser session state
- `backend/frontend/.env.local` — frontend API URL

## 4. Starting the Project

### Backend
Open Terminal 1:

```powershell
cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend"
npm start
```

Backend URL: `http://localhost:5000`

### Frontend
Open Terminal 2:

```powershell
cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend\frontend"
npm run dev
```

Frontend URL: `http://localhost:3000`

### Production frontend build

```powershell
cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend\frontend"
npm run build
npm start
```

## 5. Demo Accounts

| Role | Email | Password | Permissions |
|---|---|---|---|
| Admin | admin@lumina.com | Admin123! | Delete stories and manage content |
| Publisher | publisher@lumina.com | Publisher123! | Publish stories |
| Viewer | viewer@lumina.com | Viewer123! | Like stories and add comments |

Demo accounts are seeded automatically in the local in-memory backend.

## 6. Role-Based Workflows

### Viewer
1. Open `/auth`.
2. Sign in or register.
3. New registrations receive the `viewer` role.
4. Open `/viewer`.
5. Read all stories.
6. Like or unlike a story once per account.
7. Add comments between 2 and 500 characters.

### Publisher
1. Sign in with the publisher demo account or an account assigned the publisher role.
2. Open `/publisher`.
3. Enter a title and story content.
4. Publish the story.
5. The story shows the signed-in publisher as the author.

### Admin
1. Sign in with the admin demo account.
2. Open `/admin`.
3. Review story counts, likes, and comments.
4. Delete a story with confirmation.
5. Only the admin role can call the delete endpoint.

## 7. Authentication Behavior

- Passwords are hashed with bcrypt before storage.
- Successful login returns a JWT valid for seven days.
- The frontend stores the token and user details in `lumina_session` local storage.
- API requests send `Authorization: Bearer <token>`.
- Role authorization occurs on the backend, not only in the UI.
- Registration always assigns `viewer`; privileged roles require backend configuration.

## 8. Backend API Reference

### Health
`GET /api/health`

Returns service status and a timestamp.

### Authentication
`POST /api/auth/register`

Body:

```json
{
  "username": "New Reader",
  "email": "reader@example.com",
  "password": "Password123!"
}
```

`POST /api/auth/login`

Body:

```json
{
  "email": "viewer@lumina.com",
  "password": "Viewer123!"
}
```

### Public Feed
`GET /api/blogs`

Returns an array of story objects with likes and comments.

### Publish Story
`POST /api/blogs`

Authorization: Publisher or Admin

Body:

```json
{
  "title": "My first story",
  "content": "The complete story content goes here."
}
```

Title length: 3–120 characters.

Content length: 10–5000 characters.

### Delete Story
`DELETE /api/blogs/:id`

Authorization: Admin

### Like or Unlike
`POST /api/blogs/:id/like`

Authorization: Any authenticated role

A second request by the same account removes that account's like.

### Comment
`POST /api/blogs/:id/comments`

Authorization: Any authenticated role

Body:

```json
{
  "text": "This is a thoughtful comment."
}
```

Comment length: 2–500 characters.

## 9. Frontend Routes

- `/` — Public landing page and story feed
- `/auth` — Login and registration
- `/viewer` — Viewer dashboard
- `/publisher` — Publisher dashboard
- `/admin` — Admin dashboard

Client-side route guards redirect signed-out or unauthorized users to `/auth`; the backend remains the final authorization authority.

## 10. Environment Configuration

### Backend `.env`

```env
JWT_SECRET=replace_with_a_long_random_secret
MONGO_URI=
FRONTEND_URL=http://localhost:3000
PORT=5000
```

`MONGO_URI` is optional. If omitted or set to a placeholder, the application uses its local in-memory data store.

For a real MongoDB deployment, set `MONGO_URI` to a valid MongoDB Atlas or local MongoDB connection string.

### Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Restart the frontend after changing this file.

## 11. Data Persistence

The current local implementation stores users and stories in process memory.

- Data survives as long as the backend process remains running.
- Restarting the backend clears registered users and published stories.
- Demo accounts are recreated at backend startup.
- The welcome story is recreated at backend startup.

For durable production use, connect a persistent Mongoose database and convert the in-memory model methods to MongoDB documents.

## 12. Security Notes

Current implementation:
- Hashes passwords
- Uses JWT bearer authentication
- Restricts privileged API endpoints server-side
- Validates story and comment lengths
- Removes `x-powered-by`
- Limits JSON request bodies to 1 MB
- Restricts CORS to the configured frontend origin

Before production deployment:
- Replace the default JWT secret
- Store passwords and secrets outside source control
- Add refresh tokens or server sessions
- Add rate limiting
- Add HTTPS
- Use a managed database
- Add account verification
- Add CSRF/secure-cookie handling if switching from bearer tokens
- Add audit logs for deletion and account changes
- Replace demo credential seed behavior

## 13. Troubleshooting

### Port 3000 is occupied
Stop the existing Node process or run Next.js on a different port:

```powershell
npx next dev -p 3001
```

### Port 5000 is occupied
Stop the process using port 5000 or change `PORT` in `server.js` and `NEXT_PUBLIC_API_URL`.

### Frontend says the service is unavailable
Confirm `http://localhost:5000/api/health` responds successfully.

### Permission denied
Sign out and sign in with the role required for the action.

### Story or account disappeared
The in-memory store resets whenever the backend process restarts.

### Node dependency problems

```powershell
cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend"
npm install

cd "C:\Users\chand\OneDrive\Desktop\AI-Powered Blog Platform\backend\frontend"
npm install
```

## 14. Recommended Next Enhancements

- MongoDB persistence
- Cloud image uploads
- Rich-text editor
- Search and categories
- Pagination
- Publisher draft workflow
- Comment moderation
- User profile pages
- Email verification
- Password reset
- Admin audit history
- Automated tests
- Docker Compose deployment
- Unit and integration CI workflows
