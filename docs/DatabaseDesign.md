# Database Design

## Overview

The database is normalized around students and marks. Student profile data lives in `students`. Subject-wise academic performance lives in `marks`. A student can have many mark records, and each mark record belongs to one student.

## ER Diagram

```mermaid
erDiagram
  STUDENTS ||--o{ MARKS : has
  STUDENTS {
    bigint id PK
    varchar full_name
    varchar email UK
    varchar phone
    integer age
    varchar gender
    timestamptz created_at
    timestamptz updated_at
  }
  MARKS {
    bigint id PK
    bigint student_id FK
    varchar subject_name
    integer marks_obtained
    integer total_marks
    timestamptz created_at
  }
```

## Normalization

The design follows 3NF for the assessment scope:

- Student identity and contact attributes are stored once in `students`.
- Marks are separate from students because one student can have multiple subject records.
- Non-key mark attributes depend on the mark primary key and not on another non-key attribute.
- Email is unique because it identifies a student contact channel.

## Constraints

- `students.id` and `marks.id` are primary keys.
- `marks.student_id` references `students.id`.
- `ON DELETE CASCADE` removes marks when a student is deleted.
- `students.email` is unique.
- Age must be between 5 and 100.
- Gender must be `Male`, `Female`, or `Other`.
- Phone must match a practical phone pattern.
- Marks obtained must be non-negative.
- Total marks must be between 1 and 1000.
- Marks obtained cannot exceed total marks.

## Indexes

- `idx_students_full_name` supports name sorting and search.
- `idx_students_email` supports exact email lookup.
- `idx_students_created_at` supports recent-first pagination.
- `idx_marks_student_id` supports joins and student detail pages.
- `idx_marks_subject_name` supports subject-level filtering in future extensions.
