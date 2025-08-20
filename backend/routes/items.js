import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getItems, addItems, deleteItems, updateItems } from '../controllers/itemesController.js';

const router = express.Router();
router.get('/',authMiddleware, getItems);
router.post('/add',authMiddleware, addItems);
router.put('/:id',authMiddleware, updateItems);
router.delete('/:id',authMiddleware, deleteItems);

export default router;