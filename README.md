# Shared Workspace Web Application

## Course

SODV1201 – Introduction to Web Programming

## Project Description

A full-stack web application that connects workspace owners with coworkers looking to rent shared workspaces.

Owners can list properties and workspaces.
Coworkers can search, filter, and view workspace details.

The system includes authentication and role-based access control.

---

# Tech Stack

## Frontend

- HTML
- CSS
- JavaScript

## Backend

- Node.js
- Express.js

## Database

- SQL

## Authentication

- JSON Web Tokens (JWT)

---

# Project Phases

## Phase 1 – Frontend + Local Data

- UI implementation
- Data stored using JavaScript arrays/objects
- No database integration

## Phase 2 – Backend + Database

- RESTful API built with Express
- MySQL database integration
- Authentication using JWT
- Proper HTTP methods (GET, POST, PUT, DELETE)
- Error handling with status messages

---

# Core Features (MVP)

## User

- Register (Owner or Coworker)
- Login with JWT authentication

## Owner

- Add properties
- Add workspaces to properties
- Update properties/workspaces
- Delete properties/workspaces

## Coworker

- Search workspaces
- Filter results
- View workspace details
- View owner contact information

---

# Authentication & Authorization

- JWT-based authentication
- Role-based access:
  - Owners manage their listings
  - Coworkers search and view listings
- Protected API routes

---

# Planned Database Structure

Tables may include:

- users
- properties
- workspaces
- reviews (optional)
- ratings (optional)

---

# API Structure (Planned)

## Auth Routes

- POST /api/register
- POST /api/login

## Property Routes

- POST /api/properties
- GET /api/properties
- PUT /api/properties/:id
- DELETE /api/properties/:id

## Workspace Routes

- POST /api/workspaces
- GET /api/workspaces
- GET /api/workspaces/:id
- PUT /api/workspaces/:id
- DELETE /api/workspaces/:id

---

# Installation (Phase 2)

1. Clone repository  
   git clone <repo-url>

2. Install dependencies  
   npm install

3. Create .env file with:
   - JWT_SECRET
   - DB_HOST
   - DB_USER
   - DB_PASSWORD
   - DB_NAME

4. Start server  
   npm start

---

# Project Status

🚧 In Development

---

# Contributors

- Bekap, Marc Kellyanne
- Ebogu, Okechukwu
- Sangalang, Billy
- Tasfatzion, Killira
