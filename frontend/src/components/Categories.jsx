import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { serverURL } from '../App.jsx'

const Categories = () => {
    const [categoryName, setCategoryName] = useState('');
    const [categoryDescription, setCategoryDescription] = useState('');

    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [editCategory, setEditCategory] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editCategory) {
            try {
                const response = await axios.put(`${serverURL}/api/category/${editCategory}`, {
                    categoryName,
                    categoryDescription
                }, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("pos-token")}` }
                });

                if (response.data.success) {
                    alert('Category updated successfully!');
                    setEditCategory(null)
                    setCategoryName('')
                    setCategoryDescription('');
                    fetchCategories();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to add category');
            }
        } else {
            try {
                const response = await axios.post(`${serverURL}/api/category/add`, {
                    categoryName,
                    categoryDescription
                }, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("pos-token")}` }
                });

                if (response.data.success) {
                    alert('Category added successfully!');
                    setCategoryName('');
                    setCategoryDescription('');
                    fetchCategories();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to add category');
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                const response = await axios.delete(`${serverURL}/api/category/${id}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("pos-token")}` }
                });

                if (response.data.success) {
                    alert('Category deleted successfully!');
                    fetchCategories();
                } else {
                    alert(response.data.message);
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to delete category');
            }
        }
    }

    const fetchCategories = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${serverURL}/api/category`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                }
            });

            if (response.data.success) {
                setCategories(response.data.categories);
            } else {
                console.error('Error fetching categories:', response.data.message);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleEdit = (category) => {
        setEditCategory(category._id);
        setCategoryName(category.categoryName);
        setCategoryDescription(category.categoryDescription);
    }


    return (
        <div className="p-6 w-[calc(100vw-20rem)]">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Food Categories</h1>

            <div className="flex gap-8">

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-white font-semibold p-6 rounded-lg shadow-md w-1/3 max-h-[22rem] border border-gray-200">
                    <input
                        type="text"
                        placeholder="Category Name"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                    />
                    <textarea
                        placeholder="Category Description"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none resize-none"
                        rows={3}
                        value={categoryDescription}
                        onChange={(e) => setCategoryDescription(e.target.value)}
                    />
                    {
                        editCategory ? (
                            <button type="submit" className="bg-blue-500 font-semibold hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">
                                Update Category
                            </button>
                        ) : (
                            <button type="submit" className="bg-green-500 font-semibold hover:bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer">
                                Add Category
                            </button>
                        )
                    }
                    {
                        editCategory && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditCategory(null);
                                    setCategoryName('');
                                    setCategoryDescription('');
                                }}
                                className="bg-gray-300 hover:bg-gray-400 font-semibold text-gray-800 px-4 py-2 rounded-lg cursor-pointer"
                            >
                                Cancel
                            </button>
                        )
                    }
                </form>

                <div className="flex-1 bg-white font-semibold p-6 rounded-lg shadow-md border border-gray-200 overflow-x-auto relative max-h-[38rem]">
                    {isLoading ? (
                        <p className='absolute top-0 left-0  w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold'>Loading categories...</p>
                    ) : (
                        <table className="w-full text-left">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2">S.No.</th>
                                    <th className="px-4 py-2">Name</th>
                                    <th className="px-4 py-2">Description</th>
                                    <th className="px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody className=''>
                                {
                                    categories.length === 0 ?
                                        (
                                            <div className="absolute top-0 left-0  w-full h-full flex items-center justify-center text-gray-500 text-lg font-semibold">
                                                No categories available
                                            </div>
                                        ) : (
                                            categories.map((category, index) => (
                                                <tr key={category._id} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="px-4 py-2">{index + 1}</td>
                                                    <td className="px-4 py-2">{category.categoryName}</td>
                                                    <td className="px-4 py-2">{category.categoryDescription}</td>
                                                    <td className="px-4 py-2 flex gap-2">
                                                        <button onClick={() => handleEdit(category)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg cursor-pointer">
                                                            Edit
                                                        </button>
                                                        <button onClick={() => handleDelete(category._id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer">
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )
                                }
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Categories;
