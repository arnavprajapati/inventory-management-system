import Items from "../models/Items.js";
import { Order } from "../models/Orders.js";

const addToCart = async (req, res) => {
    try {
        const userId = req.user._id; // from auth middleware
        const { itemId, name, quantity, unitPrice } = req.body;

        if (!itemId || !name || !quantity || !unitPrice) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }
        if (quantity <= 0) {
            return res.status(400).json({ success: false, message: "Quantity must be greater than 0" });
        }

        const item = await Items.findById(itemId);
        if (!item) {
            return res.status(404).json({ success: false, message: "Item not found" });
        }

        if (item.stock < quantity) {
            return res.status(400).json({
                success: false,
                message: `Insufficient stock. Available: ${item.stock}, Requested: ${quantity}`,
            });
        }

        const totalPrice = quantity * unitPrice;

        let cart = await Order.findOne({ userId, status: "cart" });

        if (!cart) {
            cart = await Order.create({
                userId,
                items: [{ itemId, name, quantity, unitPrice, totalPrice }],
                totalAmount: totalPrice,
                status: "cart",
            });
        } else {
            const itemIndex = cart.items.findIndex(
                (item) => item.itemId.toString() === itemId.toString()
            );

            if (itemIndex > -1) {
                const newQuantity = cart.items[itemIndex].quantity + quantity;
                if (item.stock < newQuantity) {
                    return res.status(400).json({
                        success: false,
                        message: `Insufficient stock. Available: ${item.stock}, Requested: ${newQuantity}`,
                    });
                }
                cart.items[itemIndex].quantity = newQuantity;
                cart.items[itemIndex].totalPrice = newQuantity * unitPrice;
            } else {
                cart.items.push({ itemId, name, quantity, unitPrice, totalPrice });
            }

            cart.totalAmount = cart.items.reduce((sum, i) => sum + i.totalPrice, 0);
            await cart.save();
        }

        item.stock -= quantity;
        await item.save();

        res.status(200).json({ success: true, cart });
    } catch (err) {
        console.error("Error in addToCart:", err);
        res.status(500).json({ success: false, message: "Failed to add item to cart" });
    }
};

const getToCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const cart = await Order.findOne({ userId, status: "cart" });
        res.status(200).json({ success: true, cart });
    } catch (err) {
        console.error("Error in getToCart:", err);
        res.status(500).json({ success: false, message: "Failed to fetch cart" });
    }
};

export { addToCart, getToCart };