 import { Router } from 'express';
 import { protect, requireRole } from '../middleware/auth.js';
 import { listUsers,getMe } from '../controllers/userController.js';
 const router = Router();
 router.get('/', protect, requireRole('admin'), listUsers);
 router.get("/me", protect, getMe);
 export default router;