import React, { useEffect, useState } from "react";
import axios from "axios";

const MenuItems = () => {

    const [openModal, setOpenModal] = useState(false);
    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const fetchItems = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/items", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setCategories(response.data.categories);
                setSuppliers(response.data.suppliers);
            }
        } catch (error) {
            console.error("Error fetching suppliers:", error);
        } finally {
            setIsLoading(false);
        }
    }

    useState(() => {
        fetchItems()
    })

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

                {
                    openModal && (
                        <div
                            className="absolute top-0 left-0 w-full h-full bg-transparent backdrop-blur-lg flex items-center justify-center"
                            onClick={() => {
                                setOpenModal(false)
                            }}
                        >
                            <div
                                className="bg-white p-6 rounded-md shadow-lg w-[35%]"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex justify-between items-center mb-4 font-semibold">
                                    <h2 className="text-xl">
                                        Add Items
                                    </h2>
                                    <button
                                        className="text-gray-500 cursor-pointer hover:text-gray-700 font-bold"
                                        onClick={() => {
                                            setOpenModal(false);
                                        }}
                                    >
                                        X
                                    </button>
                                </div>

                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleSubmit();
                                    }}
                                >
                                    <input
                                        type="text"
                                        name="name"
                                        // value={formData.name}
                                        // onChange={handleChange}
                                        placeholder="Product Name"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    />
                                    <input
                                        type="text"
                                        name="email"
                                        // value={formData.email}
                                        // onChange={handleChange}
                                        placeholder="Description"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    />
                                    <input
                                        type="text"
                                        name="phone"
                                        // value={formData.phone}
                                        // onChange={handleChange}
                                        placeholder="Enter Price"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    />
                                    <input
                                        type="text"
                                        name="address"
                                        // value={formData.address}
                                        // onChange={handleChange}
                                        placeholder="Enter Stock"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    />

                                    <select
                                        name="category"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option key={category._id} value={category._id} className="font-semibold">
                                                {category.categoryName}
                                            </option>
                                        ))}

                                    </select>

                                    <select
                                        name="supplier"
                                        className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                                    >
                                        <option value="" className="font-semibold">Select Supplier</option>
                                        {suppliers.map((supplier) => (
                                            <option key={supplier._id} value={supplier._id} className="font-semibold">
                                                {supplier.name}
                                            </option>
                                        ))}

                                    </select>

                                    <div className="flex justify-between items-center mt-4">
                                        <button
                                            type="submit"
                                            className="w-[40%] font-semibold bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer px-5"
                                        >
                                            Add Products
                                        </button>
                                        <button
                                            type="submit"
                                            className="w-[40%] font-semibold bg-red-600 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer px-5"
                                            onClick={() => setOpenModal(false)}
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
        </div>
    );
};

export default MenuItems;