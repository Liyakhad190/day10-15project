# Day 13: Authentication & Backend Security

Implements user registration, login, bcrypt password hashing, JWT access tokens, authentication middleware, role-based authorization (`admin` / `student`), CORS, Helmet, and rate limiting.

## Setup

```bash
npm install
cp .env.example .env
npm start
```

## Endpoints

### Auth
- `POST /api/auth/register` - Register a new user (`name`, `email`, `password`, optional `role`)
- `POST /api/auth/login` - Login and receive a JWT access token
- `GET /api/auth/profile` - Protected route returning current user profile (`Authorization: Bearer <token>`)

### Protected Student Routes
- `GET /api/students` - Any authenticated user
- `POST /api/students` - Admin only
- `DELETE /api/students/:id` - Admin only
