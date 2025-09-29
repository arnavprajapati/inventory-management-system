import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { serverURL } from '../App.jsx'

const Users = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);


    const [openModal, setOpenModal] = useState(false);
    const [editRole, setEditRole] = useState(null);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${serverURL}/api/users`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                },
            });

            if (response.data.success) {
                setUsers(response.data.users);
            } else {
                console.error('Error fetching users:', response.data.message);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setIsLoading(false);
        }
    };


    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                const response = await axios.delete(
                    `${serverURL}/api/users/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                        },
                    }
                );
                if (response.data.success) {
                    alert("User deleted successfully!");
                    fetchUsers();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || "Failed to delete User");
            }
        }
    };

    const handleChange = (e) => {
        setEditRole({
            ...editRole,
            [e.target.name]: e.target.value,
        });
    };

    const handleRole = (user) => {
        setOpenModal(true);
        setEditRole({
            _id: user._id,
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
        });
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.put(
                `${serverURL}/api/users/${editRole._id}`,
                editRole,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                    },
                }
            );

            if (response.data.success) {
                alert('Role updated successfully');
                setUsers(users.map((user) => (user._id === editRole._id ? editRole : user)));
                setOpenModal(false);
                setEditRole(null);
            } else {
                console.error('Error updating role:', response.data.message);
            }
        } catch (error) {
            console.error('Error updating role:', error);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="p-6 w-full max-w-7xl mx-auto font-semibold">
            <h1 className="text-3xl font-semibold text-gray-900 mb-8">Customer Details</h1>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 overflow-x-auto transition-all duration-300">
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500"></div>
                        <p className="ml-4 text-gray-600 text-lg font-semibold">Loading Users...</p>
                    </div>
                ) : users.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg font-semibold py-10">
                        No users available
                    </p>
                ) : (
                    <table className="w-full text-left table-auto">
                        <thead className="bg-gray-50 text-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-sm">S.No.</th>
                                <th className="px-6 py-4 font-semibold text-sm">Name</th>
                                <th className="px-6 py-4 font-semibold text-sm">Email</th>
                                <th className="px-6 py-4 font-semibold text-sm">Address</th>
                                <th className="px-6 py-4 font-semibold text-sm">Role</th>
                                <th className="px-6 py-4 font-semibold text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr
                                    key={user._id}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                                >
                                    <td className="px-6 py-4 text-gray-800">{index + 1}</td>
                                    <td className="px-6 py-4 text-gray-800">{user.name}</td>
                                    <td className="px-6 py-4 text-gray-800">{user.email}</td>
                                    <td className="px-6 py-4 text-gray-800">{user.address}</td>
                                    <td className="px-6 py-4 text-gray-800">{user.role}</td>
                                    <td className="px-6 py-4 flex space-x-3">
                                        <button
                                            onClick={() => handleRole(user)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
                                        >
                                            Edit Role
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {openModal && (
                <div
                    className="absolute top-0 left-0 w-full h-full bg-transparent backdrop-blur-lg flex items-center justify-center"
                    onClick={() => {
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
                                Edit Role
                            </h2>
                            <button
                                className="text-gray-500 cursor-pointer hover:text-gray-700 font-semibold"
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
                                value={editRole.name}
                                placeholder="Name"
                                disabled
                                className="w-full cursor-pointer p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="email"
                                value={editRole.email}
                                placeholder="Email"
                                disabled
                                className="w-full cursor-pointer p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <input
                                type="text"
                                name="address"
                                value={editRole.address}
                                placeholder="Address"
                                disabled
                                className="w-full cursor-pointer p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            />
                            <select
                                name="role"
                                value={editRole.role}
                                onChange={handleChange}
                                className="w-full p-2 font-semibold mb-4 border border-gray-400 rounded-md"
                            >
                                <option value="" disabled className='font-semibold'>Select Role</option>
                                <option value="admin" className='font-semibold'>Admin</option>
                                <option value="customer" className='font-semibold'>Customer</option>
                            </select>

                            <div className="flex justify-between items-center mt-4">
                                <button
                                    type="submit"
                                    className="w-[40%] font-semibold bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer px-5"
                                    onClick={handleSubmit}
                                >
                                    Update Role
                                </button>
                                <button
                                    type="button"
                                    className="w-[40%] font-semibold bg-red-600 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer px-5"
                                    onClick={() => {
                                        setOpenModal(false)
                                        setEditRole(null);
                                    }}
                                >
                                    Cancel Update
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;