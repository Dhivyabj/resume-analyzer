import pool from '../db/pool.js';
import { parsePDF } from '../utils/pdfParser.js';
import { analyzeResume } from '../utils/geminiClient.js';

export const uploadResume = async (req, res) => {
  try {
    const file = req.file;
    const content = await parsePDF(file.path);
    const analysis = await analyzeResume(content);

    const result = await pool.query(
      'INSERT INTO resumes (filename, content, analysis) VALUES ($1, $2, $3) RETURNING *',
      [file.originalname, content, JSON.stringify(analysis)]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Resume upload failed');
  }
};