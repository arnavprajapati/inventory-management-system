import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        items: [
            {
                itemId: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
                name: { type: String, required: true },
                quantity: { type: Number, required: true },
                unitPrice: { type: Number, required: true },
                totalPrice: { type: Number, required: true },
            },
        ],
        totalAmount: { type: Number, required: true },
        status: { type: String, default: "cart" }, 
    },
    { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
