import express from 'express';
import { generateSummary, getHistory } from '../controllers/summaryController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, generateSummary);
router.route('/history').get(protect, getHistory);

export default router;
