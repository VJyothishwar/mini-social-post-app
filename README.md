# Mini Social Post Application - 3W Round 1

React.js (Vite) frontend, Node.js + Express backend, MongoDB Atlas (only 2 collections: users, posts). No TailwindCSS - basic CSS.

## Live links (verified 20 Dec 2026)
- Frontend: https://mini-social-post-app-six.vercel.app/
- Backend API: https://mini-social-post-api.vercel.app/ (health: /api/health, posts: /api/posts)
- GitHub: https://github.com/VJyothishwar/mini-social-post-app
- MongoDB: Atlas free cluster `mini-social-post` (database `mini-social`)
- Test account: jyothishwar08@gmail.com / demo123456

Note: Render required card verification even on its Free plan, so with no payment the Express backend is deployed as a Vercel serverless function instead (backend/api/index.js + backend/vercel.json). The same backend also runs as a normal server locally / on Render-style hosts (`npm start`).

## Features
- Signup / login with email + password (bcrypt hash, JWT)
- Create post with text and/or image (image upload as base64, or image URL)
- Public feed: username, content, image, likes, comment count, time
- Like / unlike any post, instant UI update
- Comment on any post, instant UI update, usernames saved

## Run locally
Backend: `cd backend && cp .env.example .env` (fill MONGO_URI, JWT_SECRET, CLIENT_URL) `npm install && npm run dev`
Frontend: `cd frontend && cp .env.example .env` (VITE_API_URL=http://localhost:5000) `npm install && npm run dev`

## Deploy
1. MongoDB Atlas: free M0 cluster, database user, allow 0.0.0.0/0, copy connection string.
2. Backend (Vercel): import repo, root `backend`, env MONGO_URI, JWT_SECRET, CLIENT_URL (frontend URL).
3. Frontend (Vercel): import repo, root `frontend`, framework Vite, env VITE_API_URL = backend URL (no trailing slash).
4. Update backend CLIENT_URL to the frontend URL and redeploy the backend.
5. Tested live: signup -> post -> like -> comment (20 Dec 2026).
