import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
    });
    const navigate = useNavigate();


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Signup Data:", formData);

        try {
            const response = await axios.post(
                "http://localhost:3000/api/users/register",
                formData,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            console.log("Response:", response.data.message);

            if (response.data.success) {
                alert("Sign up successfully!");
                navigate("/customer-dashboard");
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Error signing up:", error);
            alert(error.response?.data?.message || "Failed to sign up");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-white font-semibold">
            <div className="w-full max-w-md p-6 bg-white">
                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Create an Account
                </h2>
                <p className="text-sm text-center text-gray-500 mb-6">
                    Join us to manage your restaurant dashboard easily!
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-black"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-black"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-black"
                    />

                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-black"
                    />

                    <button
                        type="submit"
                        className="w-full py-2 mt-2 text-white bg-black rounded-md hover:bg-gray-900"
                    >
                        Sign Up
                    </button>
                </form>

                <p className="mt-4 text-sm text-center text-gray-600">
                    Already have an account?{" "}
                    <a href="/login" className="text-black font-semibold hover:underline">
                        Login
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Signup;
