# API Reference

Base URL: `http://localhost:5000/api`

All responses use JSON.

## Success Format

```json
{
  "success": true,
  "message": "Students fetched successfully",
  "data": [],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalRecords": 0,
    "hasNext": false,
    "hasPrevious": false
  }
}
```

## Error Format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "A valid email is required",
      "value": "invalid"
    }
  ]
}
```

## Health

`GET /health`

Returns API availability and timestamp.

## Students

`GET /students?page=1&limit=10&search=aarav&sortBy=created_at&sortOrder=desc`

Lists students with pagination, optional search, and sorting. Supported sort fields are `full_name`, `email`, `age`, and `created_at`.

`POST /students`

```json
{
  "full_name": "Aarav Sharma",
  "email": "aarav.sharma@example.com",
  "phone": "+91 9876543210",
  "age": 20,
  "gender": "Male"
}
```

Validation rules:

- `full_name` is required and must be 2 to 120 characters.
- `email` is required, valid, and unique.
- `phone` is required and must match a practical phone format.
- `age` must be between 5 and 100.
- `gender` must be `Male`, `Female`, or `Other`.

`GET /students/:id`

Returns a student, marks, and academic summary.

`PUT /students/:id`

Updates the same fields accepted by create.

`DELETE /students/:id`

Deletes the student and cascades related marks.

## Marks

`POST /marks`

```json
{
  "student_id": 1,
  "subject_name": "Database Systems",
  "marks_obtained": 88,
  "total_marks": 100
}
```

Validation rules:

- `student_id` must reference an existing student.
- `subject_name` is required and must be 2 to 100 characters.
- `marks_obtained` must be zero or higher.
- `total_marks` must be between 1 and 1000.
- `marks_obtained` cannot exceed `total_marks`.

`PUT /marks/:id`

```json
{
  "subject_name": "Database Systems",
  "marks_obtained": 90,
  "total_marks": 100
}
```

`DELETE /marks/:id`

Deletes a mark record.

## Swagger

Swagger UI is available at `http://localhost:5000/api/docs`.
