import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverURL } from '../App.jsx'

const AdminOrders = () => {
    const [openModal, setOpenModal] = useState(false);
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({
        status: "",
        totalAmount: "",
    });
    const [editOrder, setEditOrder] = useState(null);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${serverURL}/api/admin/orders`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setOrders(response.data.orders);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        if (editOrder) {
            try {
                const response = await axios.put(
                    `${serverURL}/api/admin/orders/${editOrder._id}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Order updated successfully!");
                    setEditOrder(null);
                    setFormData({ status: "", totalAmount: "" });
                    setOpenModal(false);
                    fetchOrders();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to update order");
            }
        } else {
            try {
                const response = await axios.post(
                    `${serverURL}/api/admin/orders/add`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Order added successfully!");
                    setFormData({ status: "", totalAmount: "" });
                    setOpenModal(false);
                    fetchOrders();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to add order");
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            try {
                const response = await axios.delete(
                    `${serverURL}/api/admin/orders/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Order deleted successfully!");
                    fetchOrders();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to delete order");
            }
        }
    };

    const handleEdit = (order) => {
        setEditOrder(order);
        setFormData({
            status: order.status,
            totalAmount: order.totalAmount,
        });
        setOpenModal(true);
    };

    const handleSearch = (value) => {
        // Placeholder: Add search logic if needed
        console.log("Search:", value);
    };

    return (
        <div>
            <h1 className="font-bold text-3xl">📋 Customer Orders</h1>
            <p className="font-semibold mt-4">
                Manage customer orders – add, edit, or remove orders.
            </p>

            <div className="flex justify-between items-center w-full rounded-md mt-8 font-semibold">
                <input
                    type="text"
                    placeholder="Search"
                    className="p-2 w-[80%] font-semibold border border-gray-400 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => handleSearch(e.target.value)}
                />
                <button
                    className="bg-blue-600 text-white w-[15%] p-2 rounded-md cursor-pointer hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 px-7"
                    onClick={() => setOpenModal(true)}
                >
                    Add Order
                </button>
            </div>

            <div className="flex-1 mt-8 min-h-[25rem] max-h-[32rem] bg-white font-semibold p-6 rounded-lg shadow-md border border-gray-200 overflow-y-auto relative">
                {isLoading ? (
                    <p className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
                        Loading Orders...
                    </p>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">S.No.</th>
                                <th className="px-4 py-2">Order ID</th>
                                <th className="px-4 py-2">Customer Name</th>
                                <th className="px-4 py-2">Items</th>
                                <th className="px-4 py-2">Total Amount (₹)</th>
                                <th className="px-4 py-2">Status</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center text-gray-500 py-4">
                                        No Orders available
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order, index) => (
                                    <tr
                                        key={order._id}
                                        className="border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-2">{index + 1}</td>
                                        <td className="px-4 py-2">{order._id}</td>
                                        <td className="px-4 py-2">{order.userId.name}</td>
                                        <td className="px-4 py-2">
                                            {order.items.map((item) => item.name).join(", ")}
                                        </td>
                                        <td className="px-4 py-2">₹{order.totalAmount.toFixed(2)}</td>
                                        <td className="px-4 py-2">{order.status}</td>
                                        <td className="px-4 py-2 flex gap-2">
                                            <button
                                                onClick={() => handleEdit(order)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(order._id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {openModal && (
                <div
                    className="absolute top-0 left-0 w-full h-full bg-transparent backdrop-blur-lg flex items-center justify-center"
                    onClick={() => {
                        if (window.confirm("Changes will be lost. Are you sure?")) {
                            setOpenModal(false);
                            setFormData({ status: "", totalAmount: "" });
                            setEditOrder(null);
                        }
                    }}
                >
                    <div
                        className="bg-white p-6 rounded-md shadow-lg w-[35%]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4 font-semibold">
                            {editOrder ? (
                                <h2 className="text-xl">Edit Order</h2>
                            ) : (
                                <h2 className="text-xl">Add Order</h2>
                            )}
                            <button
                                className="text-gray-500 cursor-pointer hover:text-gray-700 font-bold"
                                onClick={() => {
                                    setOpenModal(false);
                                    setFormData({ status: "", totalAmount: "" });
                                    setEditOrder(null);
                                }}
                            >
                                X
                            </button>
                        </div>

                        <form onSubmit={(e) => e.preventDefault()}>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            >
                                <option value="">Select Status</option>
                                <option value="cart">Cart</option>
                                <option value="placed">Placed</option>
                                <option value="delivered">Delivered</option>
                            </select>
                            <input
                                type="number"
                                name="totalAmount"
                                value={formData.totalAmount}
                                onChange={handleChange}
                                placeholder="Total Amount"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />

                            <div className="flex justify-between items-center mt-4">
                                <button
                                    type="submit"
                                    className="w-[40%] font-semibold bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer px-5"
                                    onClick={handleSubmit}
                                >
                                    {editOrder ? "Update Order" : "Add Order"}
                                </button>
                                <button
                                    type="button"
                                    className="w-[40%] font-semibold bg-red-600 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer px-5"
                                    onClick={() => {
                                        setOpenModal(false);
                                        setFormData({ status: "", totalAmount: "" });
                                        setEditOrder(null);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;