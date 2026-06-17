# Architecture

## System Architecture

```mermaid
flowchart LR
  User[Browser] --> React[React Vite Frontend]
  React --> Axios[Axios API Client]
  Axios --> Express[Express REST API]
  Express --> Controllers[Controllers]
  Controllers --> Services[Services]
  Services --> Repositories[Repositories]
  Repositories --> Postgres[(PostgreSQL)]
```

The system is split into a React frontend, an Express backend, and a PostgreSQL database. The frontend never talks to the database directly. All reads and writes pass through validated REST endpoints.

## Backend Architecture

```mermaid
flowchart TD
  Request[HTTP Request] --> Routes[Routes]
  Routes --> Validation[express-validator]
  Validation --> Controllers[Controllers]
  Controllers --> Services[Business Rules]
  Services --> Repositories[SQL Queries]
  Repositories --> Database[(PostgreSQL)]
  Database --> Repositories
  Repositories --> Services
  Services --> Controllers
  Controllers --> Response[JSON Response]
```

Routes define API entry points. Controllers translate HTTP input and output. Services own business rules such as unique email checks and record existence checks. Repositories own SQL and database mapping. Middleware handles validation failures, not-found routes, and consistent error responses.

## Frontend Architecture

```mermaid
flowchart TD
  Router[React Router] --> Layout[App Layout]
  Layout --> Pages[Pages]
  Pages --> Components[Reusable Components]
  Pages --> Api[Axios Service]
  Api --> Backend[Express API]
```

Pages contain workflow logic. Components provide reusable UI primitives such as buttons, tables, modals, pagination, loaders, and states. The API module centralizes Axios calls and error formatting.

## Database Architecture

```mermaid
flowchart LR
  Students[students] -->|one to many| Marks[marks]
```

The schema keeps student profile data separate from mark records. Cascade delete keeps the database consistent when a student record is removed.

## API Flow

```mermaid
sequenceDiagram
  participant B as Browser
  participant F as React Frontend
  participant A as Express API
  participant D as PostgreSQL
  B->>F: User action
  F->>A: Axios request
  A->>A: Validate request
  A->>D: Repository query
  D-->>A: Rows
  A-->>F: Standard JSON response
  F-->>B: Render UI state
```

## Pagination Flow

```mermaid
flowchart TD
  Query[page and limit query params] --> Parse[Normalize values]
  Parse --> SQL[LIMIT and OFFSET]
  SQL --> Count[COUNT OVER filtered rows]
  Count --> Meta[Build pagination metadata]
  Meta --> Response[Return data plus pagination]
```

## Error Handling Flow

```mermaid
flowchart TD
  Error[Thrown Error] --> Type{Known type?}
  Type -->|Validation| ValidationResponse[422 with field errors]
  Type -->|ApiError| ApiResponse[Status and message]
  Type -->|PostgreSQL| DbResponse[Mapped database message]
  Type -->|Unknown| ServerResponse[500 internal server error]
```

## Deployment Architecture

```mermaid
flowchart LR
  Vercel[Vercel Frontend] --> Render[Render Backend]
  Render --> Neon[(Neon PostgreSQL)]
```

Vercel hosts the static React build. Render runs the Node API. Neon provides managed PostgreSQL.
