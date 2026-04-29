# Cloud Task Manager

A full-stack cloud-ready task management platform built with React, Node.js, Express, and PostgreSQL.

## What It Does

Users can register, log in, create projects, add tasks, update task status, and track project progress through a dashboard.

## Tech Stack

Frontend:
- React
- Vite
- CSS

Backend:
- Node.js
- Express
- PostgreSQL
- JWT Authentication
- bcrypt Password Hashing

Production/Cloud Features:
- Environment variables
- Health check endpoint
- Error handling middleware
- Organized scalable backend structure
- Cloud-ready PostgreSQL connection
- GitHub-ready project layout

## Folder Structure

```txt
cloud-task-manager/
  backend/
  frontend/
  README.md
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Create the database tables:

```bash
psql -U postgres -d task_manager -f src/db/schema.sql
```

Run backend:

```bash
npm run dev
```

Backend runs at:

```txt
http://localhost:5000
```

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

## Resume Bullet Points

Software Engineer — Cloud Task Management Platform  
Personal Project | 2026

- Developed a full-stack cloud-based task management platform using React, Node.js, Express, and PostgreSQL
- Designed REST APIs for user authentication, project creation, task management, and progress tracking
- Implemented scalable backend architecture using routes, controllers, middleware, and database models
- Added production-ready features including environment variables, API error handling, logging, and health check endpoints
- Built a responsive dashboard to visualize task progress across active projects
- Used GitHub branches, commits, and pull requests to simulate a collaborative software development workflow
