const { query } = require('../config/database');

const findById = async (id) => {
  const result = await query('SELECT * FROM marks WHERE id = $1', [id]);
  return result.rows[0] || null;
};

const create = async (mark) => {
  const result = await query(
    `
      INSERT INTO marks (student_id, subject_name, marks_obtained, total_marks)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `,
    [mark.student_id, mark.subject_name, mark.marks_obtained, mark.total_marks]
  );

  return result.rows[0];
};

const update = async (id, mark) => {
  const result = await query(
    `
      UPDATE marks
      SET subject_name = $1,
          marks_obtained = $2,
          total_marks = $3
      WHERE id = $4
      RETURNING *
    `,
    [mark.subject_name, mark.marks_obtained, mark.total_marks, id]
  );

  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await query('DELETE FROM marks WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
};

module.exports = { findById, create, update, remove };
