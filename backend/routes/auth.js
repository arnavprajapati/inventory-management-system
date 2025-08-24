import express from 'express';
import { login } from "../controllers/authControllers.js";

import { validate } from '../middleware/validatorMiddleware.js';
import { userLoginValidator } from '../validators/validator.js';

const router = express.Router();

router.post('/login', userLoginValidator(), validate, login);

export default router;