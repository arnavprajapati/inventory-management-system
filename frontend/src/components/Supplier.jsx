import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverURL } from '../App.jsx'

const Supplier = () => {
    const [addEditModal, setAddEditModal] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        itemSupplied: "",
        email: "",
        phone: "",
        address: "",
    });
    const [isLoading, setIsLoading] = useState(true);
    const [suppliers, setSuppliers] = useState([]);
    const [filteredSuppliers, setFilteredSuppliers] = useState([]);
    const [editSupplier, setEditSupplier] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async () => {
        if (editSupplier) {
            try {
                const response = await axios.put(
                    `${serverURL}/api/supplier/${editSupplier}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Supplier updated successfully!");
                    setEditSupplier(null);
                    setFormData({ name: "", email: "", phone: "", address: "", itemSupplied: "" });
                    setAddEditModal(false);
                    fetchSuppliers();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to update supplier");
            }
        } else {
            try {
                const response = await axios.post(
                    `${serverURL}/api/supplier/add`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Supplier added successfully!");
                    setAddEditModal(false);
                    setFormData({ name: "", email: "", phone: "", address: "", itemSupplied: "" });
                    fetchSuppliers();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to add supplier");
            }
        }
    };

    const fetchSuppliers = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${serverURL}/api/supplier`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });
            if (response.data.success) {
                setSuppliers(response.data.suppliers);
                setFilteredSuppliers(response.data.suppliers);
            }
        } catch (error) {
            console.error("Error fetching suppliers:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const handleEdit = (supplier) => {
        setEditSupplier(supplier._id);
        setFormData({
            name: supplier.name,
            itemSupplied: supplier.itemSupplied,
            email: supplier.email,
            phone: supplier.phone,
            address: supplier.address,
        });
        setAddEditModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this supplier?")) {
            try {
                const response = await axios.delete(
                    `${serverURL}/api/supplier/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("Supplier deleted successfully!");
                    fetchSuppliers();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to delete supplier");
            }
        }
    };

    const handleSearch = (searchTerm) => {
        if (!searchTerm) {
            setFilteredSuppliers(suppliers);
        } else {
            setFilteredSuppliers(
                suppliers.filter((supplier) =>
                    supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
            );
        }
    };

    return (
        <div>
            <h1 className="font-bold text-3xl">Supplier Management</h1>
            <p className="font-semibold mt-4">
                Manage ingredient suppliers for your restaurant.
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
                    onClick={() => {
                        setAddEditModal(true);
                        setEditSupplier(null);
                        setFormData({ name: "", email: "", phone: "", address: "" });
                    }}
                >
                    Add Supplier
                </button>
            </div>

            <div className="flex-1 mt-8 min-h-[25rem] max-h-[40rem] bg-white font-semibold p-6 rounded-lg shadow-md border border-gray-200 overflow-y-auto relative">
                {isLoading ? (
                    <p className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
                        Loading suppliers...
                    </p>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">S.No.</th>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Item Supplied</th>
                                <th className="px-4 py-2">Email</th>
                                <th className="px-4 py-2">Phone</th>
                                <th className="px-4 py-2">Address</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredSuppliers.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center py-6 text-gray-500 text-2xl font-semibold"
                                    >
                                        No suppliers available
                                    </td>
                                </tr>
                            ) : (
                                filteredSuppliers.map((supplier, index) => (
                                    <tr
                                        key={supplier._id}
                                        className="border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-2">{index + 1}</td>
                                        <td className="px-4 py-2">{supplier.name}</td>
                                        <td className="px-4 py-2">{supplier.itemSupplied}</td>
                                        <td className="px-4 py-2">{supplier.email}</td>
                                        <td className="px-4 py-2">{supplier.phone}</td>
                                        <td className="px-4 py-2">{supplier.address}</td>
                                        <td className="px-4 py-2 flex gap-2">
                                            <button
                                                onClick={() => handleEdit(supplier)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(supplier._id)}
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

            {addEditModal && (
                <div
                    className="absolute top-0 left-0 w-full h-full bg-transparent backdrop-blur-lg flex items-center justify-center"
                    onClick={() => {
                        alert("Changes will be lost. Are you sure?");
                        setAddEditModal(false);
                        setEditSupplier(null);
                    }}
                >
                    <div
                        className="bg-white p-6 rounded-md shadow-lg w-[35%]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4 font-semibold">
                            <h2 className="text-xl">
                                {editSupplier ? "Edit Supplier" : "Add Supplier"}
                            </h2>
                            <button
                                className="text-gray-500 cursor-pointer hover:text-gray-700 font-bold"
                                onClick={() => {
                                    setAddEditModal(false);
                                    setEditSupplier(null);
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
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Supplier Name"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="itemSupplied"
                                value={formData.itemSupplied}
                                onChange={handleChange}
                                placeholder="Item Supplied"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Supplier Email"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Supplier Phone Number"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Supplier Address"
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <button
                                type="submit"
                                className="w-full font-semibold bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer px-5"
                            >
                                {editSupplier ? "Update Supplier" : "Add Supplier"}
                            </button>
                            {editSupplier && (
                                <button
                                    type="button"
                                    className="w-full font-semibold bg-gray-400 text-white p-2 rounded-md hover:bg-gray-500 mt-2 cursor-pointer"
                                    onClick={() => {
                                        setEditSupplier(null);
                                        setAddEditModal(false);
                                        setFormData({
                                            name: "",
                                            email: "",
                                            phone: "",
                                            address: "",
                                        });
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Supplier;
