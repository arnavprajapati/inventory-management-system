import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverURL } from '../App.jsx'

const MenuItems = () => {

    const [openModal, setOpenModal] = useState(false);
    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
        supplierId: ""
    })

    const [foodItems, setFoodItems] = useState([]);
    const [editItem, setEditItem] = useState(null);

    const fetchItems = async () => {
        try {
            const response = await axios.get(`${serverURL}/api/items`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setFoodItems(response.data.foodItems);
                setCategories(response.data.categories);
                setSuppliers(response.data.suppliers);
            }
        } catch (error) {
            console.error("Error fetching suppliers:", error);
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

    const handleSubmit = async () => {
        console.log("Form Data:", formData);
        if (editItem) {
            try {
                const response = await axios.put(
                    `${serverURL}/api/items/${editItem._id}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Items updated successfully!");
                    setEditItem(null);
                    setFormData({
                        name: "",
                        description: "",
                        price: "",
                        stock: "",
                        categoryId: "",
                        supplierId: ""
                    });
                    setOpenModal(false);
                    fetchItems();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to update supplier");
            }
        } else {
            try {
                const config = {
                    method: "post",
                    url: `${serverURL}/api/items/add`,
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                    },
                    data: formData,
                }
                const response = await axios(config);
                console.log("Response:", response.data.message);
                if (response.data.success) {
                    alert("Item added successfully!");
                    setOpenModal(false);
                    setFormData({
                        name: "",
                        description: "",
                        price: "",
                        stock: "",
                        categoryId: "",
                        supplierId: ""
                    });
                    fetchItems();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                console.error("Error adding item:", error);
                alert(error.response?.data?.message || "Failed to add item");
            }
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this foodItems?")) {
            try {
                const response = await axios.delete(
                    `${serverURL}/api/items/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Items deleted successfully!");
                    fetchItems();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to delete items");
            }
        }
    };

    const handleEdit = (item) => {
        setEditItem(item)
        setFormData({
            name: item.name,
            description: item.description,
            price: item.price,
            stock: item.stock,
            categoryId: item.categoryId._id,
            supplierId: item.supplierId._id
        });
        setOpenModal(true);
    }

    return (
        <div>
            <h1 className="font-bold text-3xl">🍽️ Menu Items</h1>
            <p className="font-semibold mt-4">
                Manage your restaurant’s dishes – add, edit, or remove menu items across different categories.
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
                    Add Items
                </button>
            </div>

            <div className="flex-1 mt-8 min-h-[25rem] max-h-[32rem] bg-white font-semibold p-6 rounded-lg shadow-md border border-gray-200 overflow-y-auto relative">
                {isLoading ? (
                    <p className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
                        Loading FoodItems...
                    </p>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">S.No.</th>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Description</th>
                                <th className="px-4 py-2">Price</th>
                                <th className="px-4 py-2">Stock</th>
                                <th className="px-4 py-2">Category</th>
                                <th className="px-4 py-2">Supplier</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {foodItems.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="text-center text-gray-500 py-4">
                                        No Food Items available
                                    </td>
                                </tr>
                            ) : (
                                foodItems.map((items, index) => (
                                    <tr
                                        key={items._id}
                                        className="border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-2">{index + 1}</td>
                                        <td className="px-4 py-2">{items.name}</td>
                                        <td className="px-4 py-2">{items.description}</td>
                                        <td className="px-4 py-2">{items.price}</td>
                                        <td className="px-4 py-2">{items.stock}</td>
                                        <td className="px-4 py-2">{items.categoryId.categoryName}</td>
                                        <td className="px-4 py-2">{items.supplierId.name}</td>
                                        <td className="px-4 py-2 flex gap-2">
                                            <button
                                                onClick={() => handleEdit(items)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(items._id)}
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


            {
                openModal && (
                    <div
                        className="absolute top-0 left-0 w-full h-full bg-transparent backdrop-blur-lg flex items-center justify-center"
                        onClick={() => {
                            if (window.confirm("Changes will be lost. Are you sure?")) {
                                setOpenModal(false);
                                setFormData({
                                    name: "",
                                    description: "",
                                    price: "",
                                    stock: "",
                                    categoryId: "",
                                    supplierId: ""
                                });
                                setEditItem(null);
                            }
                        }}
                    >
                        <div
                            className="bg-white p-6 rounded-md shadow-lg w-[35%]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-center mb-4 font-semibold">
                                {
                                    editItem ? (
                                        <h2 className="text-xl">
                                            Edit Items
                                        </h2>
                                    ) : (
                                        <h2 className="text-xl">
                                            Add Items
                                        </h2>
                                    )
                                }
                                <button
                                    className="text-gray-500 cursor-pointer hover:text-gray-700 font-bold"
                                    onClick={() => {
                                        setOpenModal(false);
                                        setFormData({
                                            name: "",
                                            itemSupplied: "",
                                            email: "",
                                            phone: "",
                                            address: "",
                                        });
                                    }}
                                >
                                    X
                                </button>
                            </div>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                }}
                            >
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Product Name"
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                />
                                <input
                                    type="text"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Description"
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                />
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Enter Price"
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                />
                                <input
                                    type="number"
                                    name="stock"
                                    value={formData.stock}
                                    min={0}
                                    onChange={handleChange}
                                    placeholder="Enter Stock"
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                />

                                <select
                                    name="categoryId"
                                    value={formData.categoryId}
                                    onChange={handleChange}
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                >
                                    <option value="" className="font-semibold">Select Category</option>
                                    {categories.map((category) => (
                                        <option
                                            key={category._id}
                                            value={category._id}
                                            className="font-semibold"
                                        >
                                            {category.categoryName}
                                        </option>
                                    ))}
                                </select>


                                <select
                                    name="supplierId"
                                    value={formData.supplierId}
                                    onChange={handleChange}
                                    className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                >
                                    <option value="" className="font-semibold">Select Supplier</option>
                                    {suppliers.map((supplier) => (
                                        <option
                                            key={supplier._id}
                                            value={supplier._id}
                                            className="font-semibold">
                                            {supplier.name}
                                        </option>
                                    ))}

                                </select>

                                <div className="flex justify-between items-center mt-4">
                                    <button
                                        type="submit"
                                        className="w-[40%] font-semibold bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer px-5"
                                        onClick={handleSubmit}
                                    >
                                        {editItem ? "Update Item" : "Add Item"}
                                    </button>
                                    <button
                                        type="button"
                                        className="w-[40%] font-semibold bg-red-600 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer px-5"
                                        onClick={() => {
                                            setOpenModal(false)
                                            setFormData({
                                                name: "",
                                                description: "",
                                                price: "",
                                                stock: "",
                                                categoryId: "",
                                                supplierId: ""
                                            })
                                        }}
                                    >
                                        Cancel Products
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }

        </div>
    );
};

export default MenuItems;