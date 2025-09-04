 import { Router } from 'express';
 import { protect, requireRole } from '../middleware/auth.js';
 import { listProducts, getProduct, createProduct, updateProduct,
 deleteProduct } from '../controllers/productController.js';
 import upload from '../middleware/upload.js';
// import Protected from '../../frontend/ecommerse/src/components/Protected.jsx';

 const router = Router();
 router.get('/', listProducts);
 router.get('/:id', getProduct);
//  router.post('/post', auth, upload.single('image'), createItem);

// router.post('/', protect, requireRole('admin'), createProduct);
  router.post('/',protect, upload.single('image'), createProduct);
 router.put('/:id', protect, requireRole('admin'), updateProduct);
 router.delete('/:id', protect, requireRole('admin'), deleteProduct);
 export default router;