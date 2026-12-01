# Day 15: Final MERN Stack Project

Complete production-ready MERN Student Management application featuring JWT authentication, role-based access control (`admin` / `student`), search, filtering, pagination, security middleware, and automated backend smoke tests.

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
```

Run backend tests:
```bash
cd backend
npm test
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Deployment Checklist

1. Provision a MongoDB Atlas cluster and copy the connection string into `MONGODB_URI`.
2. Deploy `backend/` to a Node hosting platform (e.g., Render, Railway, or Fly.io) with `NODE_ENV=production`, `JWT_SECRET`, `MONGODB_URI`, and `CLIENT_ORIGIN` set.
3. Build `frontend/` (`npm run build`) and deploy `dist/` to Vercel or Netlify with `VITE_API_URL` pointing to your deployed backend `/api` URL.
