import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerItems = () => {

    const [openModal, setOpenModal] = useState(false);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
        categoryName: "",
        quantity: 1,
    })

    const [foodItems, setFoodItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);

    const fetchItems = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/items", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setFoodItems(response.data.foodItems);
                setCategories(response.data.categories);
            }
        } catch (error) {
            console.error("Error fetching food items:", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchItems()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleQuantityChange = (e) => {
        const quantity = parseInt(e.target.value) || 0;
        setFormData((prevData) => ({
            ...prevData,
            quantity: quantity,
        }));
    }

    const handleSearch = (value) => {
        setSearchTerm(value);
    }

    const filteredFoodItems = foodItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.categoryId.categoryName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTotalPrice = () => {
        return (parseFloat(formData.price) * parseInt(formData.quantity || 0)).toFixed(2);
    }

    const handleAddToCart = async () => {
        if (!formData.quantity || formData.quantity <= 0) {
            alert("Please enter a valid quantity");
            return;
        }

        if (formData.quantity > selectedItem.stock) {
            alert(`Sorry, only ${selectedItem.stock} items available in stock`);
            return;
        }

        try {
            const response = await axios.put(
                `http://localhost:3000/api/items/${selectedItem._id}`,
                {
                    name: selectedItem.name,
                    description: selectedItem.description,
                    price: selectedItem.price,
                    stock: selectedItem.stock - parseInt(formData.quantity),
                    categoryId: selectedItem.categoryId._id,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                    },
                }
            );

            if (response.data.success) {
                alert(`Added ${formData.quantity} ${formData.name}(s) to cart!\nTotal: ₹${getTotalPrice()}`);
                setOpenModal(false);
                setFormData({
                    name: "",
                    description: "",
                    price: "",
                    stock: "",
                    categoryId: "",
                    categoryName: "",
                    quantity: 1,
                });
                setSelectedItem(null);
                fetchItems();
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert(error.response?.data?.message || "Failed to add to cart");
        }
    }

    const handleOrder = (items) => {
        if (items.stock <= 0) {
            alert("This item is out of stock!");
            return;
        }
        
        setSelectedItem(items);
        setOpenModal(true);
        setFormData({
            name: items.name,
            description: items.description,
            price: items.price,
            stock: items.stock,
            categoryId: items.categoryId._id, 
            categoryName: items.categoryId.categoryName,
            quantity: 1,
        });
        console.log("Selected Item:", items);
    }

    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            price: "",
            stock: "",
            categoryId: "",
            categoryName: "",
            quantity: 1,
        });
        setSelectedItem(null);
    }

    return (
        <div>
            <h1 className="font-bold text-3xl">🍽️ Menu Items</h1>
            <p className="font-semibold mt-4">
                Browse and order your favorite dishes – select items to add to your cart.
            </p>

            <div className="flex justify-between items-center w-full rounded-md mt-8 font-semibold">
                <input
                    type="text"
                    placeholder="Search items, categories, or descriptions..."
                    className="p-2 w-full font-semibold border border-gray-400 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => handleSearch(e.target.value)}
                />
            </div>

            <div className="flex-1 mt-8 min-h-[25rem] max-h-[32rem] bg-white font-semibold p-6 rounded-lg shadow-md border border-gray-200 overflow-y-auto relative">
                {isLoading ? (
                    <p className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
                        Loading Menu Items...
                    </p>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">S.No.</th>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Category</th>
                                <th className="px-4 py-2">Description</th>
                                <th className="px-4 py-2">Price (₹)</th>
                                <th className="px-4 py-2">Stock</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFoodItems.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center text-gray-500 py-4">
                                        {searchTerm ? "No items found matching your search" : "No Menu Items available"}
                                    </td>
                                </tr>
                            ) : (
                                filteredFoodItems.map((items, index) => (
                                    <tr
                                        key={items._id}
                                        className={`border-b border-gray-200 hover:bg-gray-50 ${items.stock <= 0 ? 'opacity-50' : ''}`}
                                    >
                                        <td className="px-4 py-2">{index + 1}</td>
                                        <td className="px-4 py-2">{items.name}</td>
                                        <td className="px-4 py-2">{items.categoryId.categoryName}</td>
                                        <td className="px-4 py-2">{items.description}</td>
                                        <td className="px-4 py-2">₹{items.price}</td>
                                        <td className="px-4 py-2">
                                            <span className={`${items.stock <= 5 && items.stock > 0 ? 'text-orange-600' : items.stock <= 0 ? 'text-red-600' : 'text-green-600'}`}>
                                                {items.stock <= 0 ? 'Out of Stock' : items.stock}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2 flex gap-2">
                                            <button
                                                onClick={() => handleOrder(items)}
                                                disabled={items.stock <= 0}
                                                className={`px-3 py-1 rounded-lg cursor-pointer text-white ${
                                                    items.stock <= 0 
                                                        ? 'bg-gray-400 cursor-not-allowed' 
                                                        : 'bg-green-500 hover:bg-green-600'
                                                }`}
                                            >
                                                {items.stock <= 0 ? 'Unavailable' : 'Add to Cart'}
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
                <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-green-600">🛒 Add to Cart</h2>
                            <button
                                className="text-gray-500 hover:text-gray-700 text-xl"
                                onClick={() => { setOpenModal(false); resetForm(); }}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={(e) => { e.preventDefault(); handleAddToCart(); }}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Item Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    disabled
                                    className="w-full p-2 border rounded-md bg-gray-50"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Unit Price</label>
                                    <input
                                        type="text"
                                        value={`₹${formData.price}`}
                                        disabled
                                        className="w-full p-2 border rounded-md bg-gray-50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Available</label>
                                    <input
                                        type="text"
                                        value={formData.stock}
                                        disabled
                                        className="w-full p-2 border rounded-md bg-gray-50"
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">
                                    Quantity <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    value={formData.quantity}
                                    onChange={handleQuantityChange}
                                    min="1"
                                    max={formData.stock}
                                    className="w-full p-2 border-2 border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-6 p-3 bg-blue-50 rounded-md">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">Total:</span>
                                    <span className="text-2xl font-bold text-blue-600">₹{getTotalPrice()}</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 bg-green-600 text-white p-3 rounded-md hover:bg-green-700"
                                >
                                    🛒 Add to Cart - ₹{getTotalPrice()}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setOpenModal(false); resetForm(); }}
                                    className="px-6 bg-gray-500 text-white p-3 rounded-md hover:bg-gray-600"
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

export default CustomerItems;