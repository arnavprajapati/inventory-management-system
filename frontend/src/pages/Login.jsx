import React, { use, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { useAuth } from '../context/authContext.jsx';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const { login } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Login attempted with:', { email, password });
        try {
            const response = await axios({
                method: 'post',
                url: 'http://localhost:3000/api/auth/login',
                data: {
                    email,
                    password
                },
            });
            console.log(response);
            if (response.data.success) {
                await login(response.data.user, response.data.token);
                if (response.data.user.role === 'admin') {
                    navigate('/admin/dashboard');
                } else if (response.data.user.role === 'employee') {
                    navigate('/employee/dashboard');
                }
            } else {
                alert(response.data.message || 'Login failed');
                console.error('Login error:', response.data.message);
            }
        } catch (error) {
            if (error.response) {
                console.error('Login error:', error.response.data);
                alert(error.response.data.message || 'Login failed');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-300"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;