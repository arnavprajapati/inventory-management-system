import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getUsers, addUser, editRoleUser, deleteUser } from '../controllers/userController.js';
import { validate } from '../middleware/validatorMiddleware.js';
import { userRegisterValidator } from '../validators/validator.js';

const router = express.Router();
router.get('/', authMiddleware, getUsers);
router.post('/register', userRegisterValidator(), validate, addUser);
router.put('/:id', authMiddleware, editRoleUser);
router.delete('/:id', authMiddleware, deleteUser);

export default router;