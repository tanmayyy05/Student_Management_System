# Demo Video Script

## Opening

Introduce the project as a complete Student Management System built with React, Express, and PostgreSQL. Mention that it includes CRUD, pagination, validation, Swagger, Postman, SQL scripts, and deployment documentation.

## Backend Walkthrough

Show `backend/src` and explain the clean architecture layers: routes, validations, controllers, services, repositories, middleware, and config. Open Swagger at `/api/docs` and show the student and marks endpoints.

## Database Walkthrough

Show `database/schema.sql`. Explain the normalized `students` and `marks` tables, one-to-many relationship, unique email, foreign key cascade, indexes, checks, and timestamp trigger.

## Frontend Walkthrough

Open the Vite app. Show the dashboard summary, latest students table, and navigation. Open the Students page and demonstrate search, sort, pagination, view, edit, and delete confirmation.

## CRUD Demo

Create a student. Show validation by trying an invalid email or age. Save a valid record. Open details, add marks, edit marks, and delete marks. Return to the list and confirm updates.

## Closing

Summarize that the project is installable with `npm install`, runnable with `npm run dev`, and ready for GitHub or ZIP submission.
