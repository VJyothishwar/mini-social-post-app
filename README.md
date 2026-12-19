# Mini Social Post Application - 3W Round 1

React.js frontend, Node.js + Express backend, MongoDB (only 2 collections: users, posts). No TailwindCSS - basic CSS.

## Features
- Signup / login with email + password (bcrypt hash, JWT)
- Create post with text and/or image (image upload as base64, or image URL)
- Public feed: username, content, image, likes, comment count, time
- Like / unlike any post, instant UI update
- Comment on any post, instant UI update, usernames saved

## Run locally
Backend: `cd backend && cp .env.example .env` (fill MONGO_URI, JWT_SECRET) `npm install && npm run dev`
Frontend: `cd frontend && cp .env.example .env` `npm install && npm run dev`

## Deploy
1. MongoDB Atlas: free cluster, database user, allow 0.0.0.0/0, copy connection string.
2. Render: New Web Service from GitHub repo, root `backend`, build `npm install`, start `npm start`, env MONGO_URI, JWT_SECRET, CLIENT_URL (frontend URL).
3. Vercel: import repo, root `frontend`, framework Vite, env VITE_API_URL = Render backend URL (no trailing slash).
4. Update Render CLIENT_URL to Vercel URL, redeploy backend.
5. Test: signup -> login -> post text -> post image -> like -> comment -> logout/login again.
6. Submit form only after test: https://forms.gle/eriRaMuN8Tu6t4Rs7 (repo + live links). Do not reply to HR email.
Deadline: 21 Dec 2026.
