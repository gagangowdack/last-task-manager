import express from 'express';
const router = express.Router();
import  leaveController from '../controolers/leaveController.js';

// POST /api/leaves/apply
router.post('/apply', leaveController.applyLeave);

export default router;