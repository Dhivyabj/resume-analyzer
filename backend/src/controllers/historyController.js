import pool from '../db/pool.js';

export const getAllResumes = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM resumes ORDER BY uploaded_at DESC');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Fetch error:', err.message);
    res.status(500).send('Failed to retrieve resumes');
  }
};