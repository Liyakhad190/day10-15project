# Day 10: Express.js & Student REST API

A RESTful Student API built with Express.js demonstrating routing, request/response handling, route & query parameters, custom middleware, and error-handling middleware.

## Setup

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/students` | List all students (supports `?course=` and `?year=`) |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/:id` | Update a student by ID |
| DELETE | `/api/students/:id` | Delete a student by ID |

## Example Request Body (`POST` / `PUT`)

```json
{
  "name": "Meera Iyer",
  "email": "meera@example.com",
  "course": "Data Science",
  "year": 2
}
```
