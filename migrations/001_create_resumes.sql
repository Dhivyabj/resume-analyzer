CREATE TABLE resumes (
  id SERIAL PRIMARY KEY,
  filename TEXT,
  content TEXT,
  analysis JSONB,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);