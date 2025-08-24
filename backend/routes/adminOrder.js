import express from "express";
import { getAllOrders, updateOrder, deleteOrder, addOrder } from "../controllers/adminOrderConteollers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/orders", authMiddleware, getAllOrders);
router.put("/orders/:id", authMiddleware, updateOrder);
router.delete("/orders/:id", authMiddleware, deleteOrder);
router.post("/orders/add", authMiddleware, addOrder);

export default router;