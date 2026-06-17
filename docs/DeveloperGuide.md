# Developer Guide

## Backend Folders

`src/config` stores environment and database setup. `env.js` reads process variables and applies local defaults. `database.js` creates the PostgreSQL connection pool.

`src/routes` maps HTTP methods and paths to validation and controllers.

`src/validations` contains express-validator chains for students, marks, route params, pagination, sorting, and query filters.

`src/controllers` handles request and response translation. Controllers do not contain SQL.

`src/services` contains business rules. Student services enforce unique emails and not-found handling. Mark services verify the student exists before creating marks.

`src/repositories` contains SQL queries and row mapping. This is the only backend layer that talks directly to PostgreSQL.

`src/middlewares` contains validation, not-found, and global error handlers.

`src/utils` contains shared helpers for API responses, pagination, and typed API errors.

`src/docs` contains Swagger setup.

## Backend Request Lifecycle

1. A request enters `server.js` and `app.js`.
2. Express applies security, CORS, JSON parsing, and logging middleware.
3. The route matches the endpoint.
4. express-validator checks body, params, and query values.
5. The controller calls the service.
6. The service applies business rules and calls repositories.
7. The repository executes SQL through the shared `pg` pool.
8. The controller returns a standard JSON success response.
9. Errors are passed to the global error handler.

## Controller Flow

Controllers are intentionally thin. For example, `studentController.listStudents` reads query params, asks the service for students, and returns `{ success, message, data, pagination }`.

## Service Flow

Services protect business behavior. `createStudent` checks that email is unique before insert. `deleteStudent` verifies the student exists before deleting. `createMark` verifies the student exists before inserting marks.

## Repository Flow

Repositories prepare SQL statements with parameterized queries. They never interpolate user input directly except for whitelisted sort column names. This keeps pagination and sorting flexible without exposing SQL injection risks.

## Database Flow

`students` stores the core profile. `marks` stores many academic records per student. The foreign key uses cascade delete, so removing a student automatically removes dependent marks.

## Frontend Folders

`src/routes` defines application routes.

`src/layouts` contains the persistent dashboard shell.

`src/pages` contains workflow screens: dashboard, students list, student form, and student details.

`src/components` contains reusable UI components: button, input, select, table, modal, pagination, loader, toast, card, badge, empty state, and error state.

`src/services` contains Axios API calls and error formatting.

`src/hooks` contains shared React hooks such as debounced search.

`src/utils` contains formatting helpers.

## Frontend Request Flow

1. A page calls a function from `services/api.js`.
2. Axios sends the request to the backend base URL.
3. The page stores loading, data, and error state.
4. Reusable components render the correct state.
5. Toast notifications report successful writes and API errors.

## State Management Flow

Local component state is enough for this assessment because workflows are direct and scoped. Dashboard state, list filters, pagination, form fields, and modal state live in the page that owns the workflow.

## Major Files

- `backend/src/app.js`: Express app composition.
- `backend/src/repositories/studentRepository.js`: student SQL, pagination, and academic summary aggregation.
- `backend/src/services/studentService.js`: student business rules.
- `backend/src/middlewares/errorHandler.js`: consistent error output.
- `frontend/src/pages/StudentsList.jsx`: search, sort, pagination, table actions, delete modal.
- `frontend/src/pages/StudentDetails.jsx`: student profile, marks table, marks modal operations.
- `frontend/src/components/Toast.jsx`: global toast provider.
