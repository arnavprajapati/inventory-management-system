import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverURL } from '../App.jsx'

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCart = async () => {
        try {
            const response = await axios.get(`${serverURL}/api/order/cart`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setCart(response.data.cart);
            } else {
                setError("No cart found");
            }
        } catch (err) {
            console.error("Error fetching cart:", err);
            setError("Failed to fetch cart");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    return (
        <div className="p-6">
            <h1 className="font-bold text-3xl mb-4">🛒 Your Cart</h1>
            {isLoading ? (
                <p className="text-gray-500 text-lg">Loading cart...</p>
            ) : error ? (
                <p className="text-red-500 text-lg">{error}</p>
            ) : !cart || cart.items.length === 0 ? (
                <p className="text-gray-500 text-lg">Your cart is empty</p>
            ) : (
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                    <table className="w-full text-left font-semibold">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">S.No.</th>
                                <th className="px-4 py-2">Item Name</th>
                                <th className="px-4 py-2">Quantity</th>
                                <th className="px-4 py-2">Unit Price (₹)</th>
                                <th className="px-4 py-2">Total Price (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.items.map((item, index) => (
                                <tr key={item.itemId} className="border-b border-gray-200 hover:bg-gray-50 font-semibold">
                                    <td className="px-4 py-2">{index + 1}</td>
                                    <td className="px-4 py-2">{item.name}</td>
                                    <td className="px-4 py-2">{item.quantity}</td>
                                    <td className="px-4 py-2">₹{item.unitPrice.toFixed(2)}</td>
                                    <td className="px-4 py-2">₹{item.totalPrice.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="font-semibold">
                                <td colSpan="4" className="px-4 py-2 text-right">Total Amount:</td>
                                <td className="px-4 py-2">₹{cart.totalAmount.toFixed(2)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Cart;