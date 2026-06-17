const swaggerJsdoc = require('swagger-jsdoc');

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Student Management System API',
      version: '1.0.0',
      description: 'REST API for students, marks, pagination, validation, and academic summaries.'
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local development server'
      }
    ],
    components: {
      schemas: {
        StudentInput: {
          type: 'object',
          required: ['full_name', 'email', 'phone', 'age', 'gender'],
          properties: {
            full_name: { type: 'string', example: 'Aarav Sharma' },
            email: { type: 'string', format: 'email', example: 'aarav.sharma@example.com' },
            phone: { type: 'string', example: '+91 9876543210' },
            age: { type: 'integer', example: 20 },
            gender: { type: 'string', enum: ['Male', 'Female', 'Other'], example: 'Male' }
          }
        },
        MarkInput: {
          type: 'object',
          required: ['student_id', 'subject_name', 'marks_obtained', 'total_marks'],
          properties: {
            student_id: { type: 'integer', example: 1 },
            subject_name: { type: 'string', example: 'Database Systems' },
            marks_obtained: { type: 'integer', example: 88 },
            total_marks: { type: 'integer', example: 100 }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Validation failed' },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: { type: 'string', example: 'email' },
                  message: { type: 'string', example: 'A valid email is required' }
                }
              }
            }
          }
        }
      }
    },
    paths: {
      '/api/health': {
        get: {
          tags: ['Health'],
          summary: 'Check API health',
          responses: {
            200: { description: 'API is available' }
          }
        }
      },
      '/api/students': {
        get: {
          tags: ['Students'],
          summary: 'List students with search, sorting, and pagination',
          parameters: [
            { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
            { name: 'limit', in: 'query', schema: { type: 'integer', default: 10 } },
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'sortBy', in: 'query', schema: { type: 'string', enum: ['full_name', 'email', 'age', 'created_at'] } },
            { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'] } }
          ],
          responses: {
            200: { description: 'Students fetched successfully' },
            422: { description: 'Invalid query parameters' }
          }
        },
        post: {
          tags: ['Students'],
          summary: 'Create a student',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/StudentInput' }
              }
            }
          },
          responses: {
            201: { description: 'Student created successfully' },
            409: { description: 'Email already exists' },
            422: { description: 'Validation failed' }
          }
        }
      },
      '/api/students/{id}': {
        get: {
          tags: ['Students'],
          summary: 'Get a student with marks and academic summary',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Student fetched successfully' },
            404: { description: 'Student not found' }
          }
        },
        put: {
          tags: ['Students'],
          summary: 'Update a student',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/StudentInput' }
              }
            }
          },
          responses: {
            200: { description: 'Student updated successfully' },
            404: { description: 'Student not found' }
          }
        },
        delete: {
          tags: ['Students'],
          summary: 'Delete a student and cascade marks',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Student deleted successfully' },
            404: { description: 'Student not found' }
          }
        }
      },
      '/api/marks': {
        post: {
          tags: ['Marks'],
          summary: 'Create marks for a student',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MarkInput' }
              }
            }
          },
          responses: {
            201: { description: 'Mark created successfully' },
            404: { description: 'Student not found' },
            422: { description: 'Validation failed' }
          }
        }
      },
      '/api/marks/{id}': {
        put: {
          tags: ['Marks'],
          summary: 'Update a mark record',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MarkInput' }
              }
            }
          },
          responses: {
            200: { description: 'Mark updated successfully' },
            404: { description: 'Mark not found' }
          }
        },
        delete: {
          tags: ['Marks'],
          summary: 'Delete a mark record',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Mark deleted successfully' },
            404: { description: 'Mark not found' }
          }
        }
      }
    }
  },
  apis: []
});

module.exports = { swaggerSpec };
