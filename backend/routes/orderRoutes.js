 import { Router } from 'express';
 import { protect, requireRole } from '../middleware/auth.js';
 import { placeOrder, myOrders, allOrders, updateStatus } from '../controllers/orderController.js';
 const router = Router();
 router.post('/', protect, placeOrder);
 router.get('/my', protect, myOrders);
 router.get('/', protect, requireRole('admin'), allOrders);
 router.put('/:id/status', protect, requireRole('admin'), updateStatus);
 export default router;