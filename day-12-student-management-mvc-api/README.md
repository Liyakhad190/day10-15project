# Day 12: Student Management REST API (MVC Architecture)

A complete Student Management REST API structured with MVC architecture, Mongoose CRUD, request validation, pagination, filtering, searching, and centralized error handling.

## Project Structure

- `config/db.js` - MongoDB connection setup
- `models/Student.js` - Mongoose schema and indexes
- `controllers/studentController.js` - Business logic and query handling
- `routes/studentRoutes.js` - Express route definitions
- `middleware/validateRequest.js` - Request payload validation
- `middleware/errorHandler.js` - Centralized error handling

## Setup

```bash
npm install
cp .env.example .env
npm start
```

## API Endpoints & Postman Testing

- `GET /api/students?search=aarav&course=Computer%20Science&year=3&status=active&page=1&limit=10`
- `GET /api/students/:id`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

### Sample POST Body

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollNumber": "CS-2026-01",
  "course": "Computer Science",
  "year": 3,
  "status": "active"
}
```
