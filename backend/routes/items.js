import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getItems } from '../controllers/itemesController.js';

const router = express.Router();
router.get('/',authMiddleware, getItems);
// router.post('/add',authMiddleware, addCategory);
// router.put('/:id',authMiddleware, updateCategory);
// router.delete('/:id',authMiddleware, deleteCategory);

export default router;