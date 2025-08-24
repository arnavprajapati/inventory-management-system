import { Order } from "../models/Orders.js";

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .lean();
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ success: false, message: "Failed to fetch orders" });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, totalAmount } = req.body;
    const order = await Order.findByIdAndUpdate(
      id,
      { status, totalAmount },
      { new: true, runValidators: true }
    ).populate("userId", "name email");
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("Error updating order:", err);
    res.status(500).json({ success: false, message: "Failed to update order" });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findByIdAndDelete(id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.status(200).json({ success: true, message: "Order deleted successfully" });
  } catch (err) {
    console.error("Error deleting order:", err);
    res.status(500).json({ success: false, message: "Failed to delete order" });
  }
};

const addOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount, status } = req.body;
    const order = await Order.create({ userId, items, totalAmount, status });
    const populatedOrder = await Order.findById(order._id).populate("userId", "name email");
    res.status(201).json({ success: true, order: populatedOrder });
  } catch (err) {
    console.error("Error adding order:", err);
    res.status(500).json({ success: false, message: "Failed to add order" });
  }
};

export { getAllOrders, updateOrder, deleteOrder, addOrder };