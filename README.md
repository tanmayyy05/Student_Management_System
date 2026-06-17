# Student Management System

A Full Stack Student Management System developed as part of the Zeerostock Full Stack Developer Assessment.

## Overview

This application allows administrators to manage student records and academic marks through a clean web interface. The system supports complete CRUD operations, pagination, search functionality, validations, and frontend-backend integration.

---

## Features

### Student Management

* Create student records
* View all students
* View student details
* Update student information
* Delete student records

### Marks Management

* Add marks for students
* Update marks
* Delete marks
* View student academic records

### Additional Features

* Pagination support
* Search functionality
* Sorting options
* Form validations
* Error handling
* Responsive UI
* RESTful API architecture
* Swagger API Documentation

---

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router DOM
* Lucide React

### Backend

* Node.js
* Express.js
* PostgreSQL
* pg
* express-validator
* Swagger UI

### Database

* PostgreSQL

---

## Project Structure

Student_Management_System/

backend/

* controllers
* services
* repositories
* routes
* validations
* middleware

frontend/

* pages
* components
* services
* routes

database/

* schema.sql
* migration.sql
* seed.sql

docs/

* API Documentation
* Architecture Documentation
* Database Design

---

## Database Design

### Students Table

Stores student information.

Fields:

* id
* name
* email
* phone
* created_at
* updated_at

### Marks Table

Stores subject-wise marks.

Fields:

* id
* student_id
* subject
* marks

Relationship:

* One Student → Many Marks
* Foreign Key Constraint
* ON DELETE CASCADE

---

## API Endpoints

### Student APIs

GET /api/students

GET /api/students/:id

POST /api/students

PUT /api/students/:id

DELETE /api/students/:id

### Marks APIs

POST /api/marks

PUT /api/marks/:id

DELETE /api/marks/:id

---

## Setup Instructions

### Prerequisites

* Node.js
* PostgreSQL
* Git

### Database Setup

Create database:

createdb student_management

Run schema:

psql -U postgres -d student_management -f database/schema.sql

Insert sample data:

psql -U postgres -d student_management -f database/seed.sql

### Backend Setup

cd backend

npm install

Create .env file:

PORT=5000

DATABASE_URL=postgres://postgres:password@localhost:5432/student_management

FRONTEND_URL=http://localhost:5173

Start Backend:

npm run dev

### Frontend Setup

cd frontend

npm install

Create .env file:

VITE_API_BASE_URL=http://localhost:5000/api

Start Frontend:

npm run dev

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

Swagger:
http://localhost:5000/api/docs

---

## Architecture Explanation

The project follows a layered architecture:

Controller Layer

* Handles HTTP requests and responses

Service Layer

* Contains business logic

Repository Layer

* Handles database operations

Validation Layer

* Request validation using express-validator

Database Layer

* PostgreSQL with relational schema

Frontend communicates with backend APIs using Axios.

---

## Assumptions Made

* Each student has a unique email address.
* One student can have multiple subject records.
* Marks are stored per subject.
* Deleting a student removes associated marks using ON DELETE CASCADE.
* PostgreSQL is running locally during development.

---

## Future Improvements

* Authentication & Authorization
* Role-Based Access Control
* CSV Import/Export
* Attendance Management
* Docker Deployment
* Unit & Integration Testing

---

## Author

Tanmay Wagh

Full Stack Developer Assignment Submission for Zeerostock.
