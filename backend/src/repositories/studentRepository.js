const { query } = require('../config/database');

const allowedSortColumns = {
  full_name: 's.full_name',
  email: 's.email',
  age: 's.age',
  created_at: 's.created_at'
};

const mapStudentRow = (row) => ({
  id: row.id,
  full_name: row.full_name,
  email: row.email,
  phone: row.phone,
  age: row.age,
  gender: row.gender,
  created_at: row.created_at,
  updated_at: row.updated_at,
  marks: row.marks || [],
  academic_summary: {
    subject_count: Number(row.subject_count || 0),
    marks_obtained: Number(row.total_obtained || 0),
    total_marks: Number(row.total_marks || 0),
    percentage: row.percentage === null ? null : Number(row.percentage)
  }
});

const buildSearchClause = (search, params) => {
  if (!search) {
    return '';
  }

  params.push(`%${search}%`);
  return `WHERE s.full_name ILIKE $${params.length} OR s.email ILIKE $${params.length} OR s.phone ILIKE $${params.length}`;
};

const findAll = async ({ limit, offset, search, sortBy = 'created_at', sortOrder = 'desc' }) => {
  const params = [];
  const whereClause = buildSearchClause(search, params);
  const sortColumn = allowedSortColumns[sortBy] || allowedSortColumns.created_at;
  const direction = sortOrder === 'asc' ? 'ASC' : 'DESC';

  params.push(limit, offset);
  const result = await query(
    `
      SELECT
        s.*,
        COUNT(m.id) AS subject_count,
        COALESCE(SUM(m.marks_obtained), 0) AS total_obtained,
        COALESCE(SUM(m.total_marks), 0) AS total_marks,
        CASE
          WHEN COALESCE(SUM(m.total_marks), 0) = 0 THEN NULL
          ELSE ROUND((SUM(m.marks_obtained)::numeric / SUM(m.total_marks)::numeric) * 100, 2)
        END AS percentage,
        COUNT(*) OVER() AS filtered_count
      FROM students s
      LEFT JOIN marks m ON m.student_id = s.id
      ${whereClause}
      GROUP BY s.id
      ORDER BY ${sortColumn} ${direction}
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `,
    params
  );

  const totalRecords = result.rows.length ? Number(result.rows[0].filtered_count) : 0;

  return {
    students: result.rows.map(mapStudentRow),
    totalRecords
  };
};

const findById = async (id) => {
  const result = await query(
    `
      SELECT
        s.*,
        COALESCE(
          json_agg(
            json_build_object(
              'id', m.id,
              'student_id', m.student_id,
              'subject_name', m.subject_name,
              'marks_obtained', m.marks_obtained,
              'total_marks', m.total_marks,
              'created_at', m.created_at
            ) ORDER BY m.created_at DESC
          ) FILTER (WHERE m.id IS NOT NULL),
          '[]'
        ) AS marks,
        COUNT(m.id) AS subject_count,
        COALESCE(SUM(m.marks_obtained), 0) AS total_obtained,
        COALESCE(SUM(m.total_marks), 0) AS total_marks,
        CASE
          WHEN COALESCE(SUM(m.total_marks), 0) = 0 THEN NULL
          ELSE ROUND((SUM(m.marks_obtained)::numeric / SUM(m.total_marks)::numeric) * 100, 2)
        END AS percentage
      FROM students s
      LEFT JOIN marks m ON m.student_id = s.id
      WHERE s.id = $1
      GROUP BY s.id
    `,
    [id]
  );

  return result.rows[0] ? mapStudentRow(result.rows[0]) : null;
};

const findByEmail = async (email) => {
  const result = await query('SELECT * FROM students WHERE email = $1', [email]);
  return result.rows[0] || null;
};

const create = async (student) => {
  const result = await query(
    `
      INSERT INTO students (full_name, email, phone, age, gender)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `,
    [student.full_name, student.email, student.phone, student.age, student.gender]
  );

  return result.rows[0];
};

const update = async (id, student) => {
  const result = await query(
    `
      UPDATE students
      SET full_name = $1,
          email = $2,
          phone = $3,
          age = $4,
          gender = $5,
          updated_at = NOW()
      WHERE id = $6
      RETURNING *
    `,
    [student.full_name, student.email, student.phone, student.age, student.gender, id]
  );

  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await query('DELETE FROM students WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
};

module.exports = { findAll, findById, findByEmail, create, update, remove };
