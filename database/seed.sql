TRUNCATE TABLE marks, students RESTART IDENTITY CASCADE;

INSERT INTO students (full_name, email, phone, age, gender) VALUES
  ('Aarav Sharma', 'aarav.sharma@example.com', '+91 9876543210', 20, 'Male'),
  ('Ananya Rao', 'ananya.rao@example.com', '+91 9876501234', 21, 'Female'),
  ('Kabir Mehta', 'kabir.mehta@example.com', '+91 9988776655', 19, 'Male'),
  ('Mira Iyer', 'mira.iyer@example.com', '+91 9123456780', 22, 'Female'),
  ('Rohan Das', 'rohan.das@example.com', '+91 9001122334', 20, 'Male'),
  ('Sara Khan', 'sara.khan@example.com', '+91 9090909090', 23, 'Female'),
  ('Dev Patel', 'dev.patel@example.com', '+91 9812345678', 18, 'Male'),
  ('Nisha Verma', 'nisha.verma@example.com', '+91 9898989898', 21, 'Female'),
  ('Ishaan Roy', 'ishaan.roy@example.com', '+91 9700011122', 22, 'Male'),
  ('Tara Bose', 'tara.bose@example.com', '+91 9654321098', 19, 'Female');

INSERT INTO marks (student_id, subject_name, marks_obtained, total_marks) VALUES
  (1, 'Database Systems', 88, 100),
  (1, 'Web Engineering', 91, 100),
  (1, 'Operating Systems', 82, 100),
  (2, 'Database Systems', 94, 100),
  (2, 'Web Engineering', 89, 100),
  (3, 'Computer Networks', 76, 100),
  (3, 'Data Structures', 84, 100),
  (4, 'Software Engineering', 92, 100),
  (4, 'Machine Learning', 86, 100),
  (5, 'Cloud Computing', 79, 100),
  (6, 'Cyber Security', 90, 100),
  (7, 'Data Structures', 81, 100),
  (8, 'Web Engineering', 87, 100),
  (9, 'Operating Systems', 73, 100),
  (10, 'Database Systems', 95, 100);
