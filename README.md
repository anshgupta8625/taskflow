# TaskFlow — Full Stack Productivity Dashboard

TaskFlow is a full-stack productivity app where users can sign up, manage tasks with statuses and priorities, jot down notes, and see an overview of their work on a dashboard. Built with the MERN stack (MongoDB, Express, React, Node.js) and secured with JWT authentication.

## Features

- **User authentication** — register/login with hashed passwords (bcrypt) and JWT-based sessions
- **Task management** — create, edit, delete tasks with status (`todo` / `in-progress` / `done`) and priority levels
- **Notes** — quick notes with pin-to-top support
- **Dashboard** — live stats on task counts and recent activity
- **Protected routes** — both on the API (middleware) and in the React app
- **REST API** — clean, resource-based endpoints for tasks, notes, and auth

## Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React, React Router, Tailwind CSS, Vite |
| Backend    | Node.js, Express                     |
| Database   | MongoDB with Mongoose                |
| Auth       | JWT, bcryptjs                        |

## Project Structure

```
taskflow/
├── backend/
│   ├── config/       # Database connection
│   ├── middleware/   # JWT auth middleware
│   ├── models/       # Mongoose schemas (User, Task, Note)
│   ├── routes/       # Express route handlers
│   └── server.js
└── frontend/
    └── src/
        ├── api/         # Axios instance
        ├── context/     # Auth context (global state)
        ├── components/  # Navbar, ProtectedRoute
        └── pages/       # Login, Register, Dashboard, Tasks, Notes
```

## Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev
```
API runs on `http://localhost:5000`.

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env   # defaults to localhost:5000/api
npm run dev
```
App runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint          | Description             | Auth Required |
|--------|-------------------|--------------------------|:---:|
| POST   | `/api/auth/register` | Create a new account  | No |
| POST   | `/api/auth/login`    | Log in, get JWT token | No |
| GET    | `/api/auth/me`        | Get current user      | Yes |
| GET    | `/api/tasks`          | List user's tasks     | Yes |
| POST   | `/api/tasks`          | Create a task          | Yes |
| PUT    | `/api/tasks/:id`      | Update a task           | Yes |
| DELETE | `/api/tasks/:id`      | Delete a task           | Yes |
| GET    | `/api/notes`          | List user's notes      | Yes |
| POST   | `/api/notes`          | Create a note           | Yes |
| PUT    | `/api/notes/:id`      | Update a note           | Yes |
| DELETE | `/api/notes/:id`      | Delete a note           | Yes |

## Roadmap / Ideas for Extension
- Task due-date reminders and calendar view
- Drag-and-drop Kanban board for tasks
- Dark mode
- Deploy: backend to Render/Railway, frontend to Vercel/Netlify, DB on MongoDB Atlas

## License
MIT
