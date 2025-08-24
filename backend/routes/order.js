import express from "express";
import { addToCart, getToCart } from "../controllers/orderControllers.js"
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/add", authMiddleware, addToCart);

router.get("/cart", authMiddleware, getToCart);

export default router;