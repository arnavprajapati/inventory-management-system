import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getUsers, addUser, editRoleUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();
router.get('/', authMiddleware, getUsers);
router.post('/register', authMiddleware, addUser);
router.put('/:id', authMiddleware, editRoleUser);
router.delete('/:id', authMiddleware, deleteUser);

export default router;