# Gemini AI Context File

## Project Name
Team Task Manager (Full-Stack)

## Project Overview
A full-stack task management web application where teams can create projects, assign tasks, and track progress with role-based access control (Admin/Member).

The application includes authentication, project management, task assignment, status tracking, and dashboard analytics.

---

# Tech Stack

## Frontend
- React.js
- Axios
- React Router DOM
- Tailwind CSS / Bootstrap

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas
- Mongoose ODM

## Authentication
- JWT Authentication
- bcrypt password hashing

## Deployment
- Railway

---

# Core Features

## Authentication
- User Signup
- User Login
- JWT Token Authentication
- Password Encryption

## Role-Based Access Control
### Admin
- Create projects
- Create tasks
- Assign tasks
- Update tasks
- Delete tasks
- View all users and tasks

### Member
- View assigned tasks
- Update task status

---

# Task Features
- Create Task
- Assign Task
- Update Status
- Due Dates
- Pending / In Progress / Completed tracking
- Overdue task identification

---

# Dashboard Features
- Total Tasks
- Completed Tasks
- Pending Tasks
- Overdue Tasks
- User-based task filtering

---

# Backend Requirements
- REST APIs
- MongoDB relationships
- Middleware validation
- Role-based authorization middleware
- Error handling

---

# Database Models

## User Model
- name
- email
- password
- role

## Project Model
- title
- description
- createdBy

## Task Model
- title
- description
- assignedTo
- projectId
- status
- dueDate

---

# API Endpoints

## Auth
POST /api/auth/signup
POST /api/auth/login

## Users
GET /api/users

## Projects
POST /api/projects
GET /api/projects

## Tasks
POST /api/tasks
GET /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

---

# Deployment Instructions

## Railway Deployment
1. Push code to GitHub
2. Connect Railway with GitHub repo
3. Add environment variables
4. Deploy backend and frontend

---

# Environment Variables

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

---

# Submission Requirements
- Live Application URL
- GitHub Repository
- README.md
- Demo Video (2-5 mins)

---

# Future Enhancements
- Notifications
- File Uploads
- Real-time updates using Socket.io
- Team chat integration
- Email reminders
