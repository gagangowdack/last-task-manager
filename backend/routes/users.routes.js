import express from 'express';
import { updateProfile } from '../controolers/users.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

// UPDATE PROFILE
router.put('/update-profile', protect, updateProfile);

export default router;
