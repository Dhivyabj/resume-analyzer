import express from 'express';
import { getAllResumes } from '../controllers/historyController.js';

const router = express.Router();
router.get('/history', getAllResumes);

export default router;