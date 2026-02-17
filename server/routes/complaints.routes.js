// server/src/routes/complaints.routes.js
import express from 'express';
import { createComplaint, getAllComplaints } from '../controllers/complaints.controller.js';
import { adminLogin } from '../controllers/auth.controller.js';
import { requireAdminAuth } from '../middlewares/requireAdminAuth.js';

const router = express.Router();

// Public route: Anyone can submit a complaint
router.post('/complaints', createComplaint);

// Auth route: Login to get token
router.post('/admin/login', adminLogin);

// Protected route: Only admins can view complaints
router.get('/complaints', requireAdminAuth, getAllComplaints);

export default router;