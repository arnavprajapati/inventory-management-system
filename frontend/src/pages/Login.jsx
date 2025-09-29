import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { FaUser, FaLock } from 'react-icons/fa';
import { serverURL } from '../App.jsx'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post(`${serverURL}/api/auth/login`, {
                email,
                password
            });

            if (response.data.success) {
                await login(response.data.user, response.data.token);
                if (response.data.user.role === 'admin') {
                    navigate('/admin-dashboard');
                } else if (response.data.user.role === 'customer') {
                    navigate('/customer-dashboard');
                }
            } else {
                setError(response.data.message || 'Login failed');
            }
        } catch (err) {
            const data = err.response?.data;
            if (data?.errors) {
                setError(data.errors.map(e => `${e.field}: ${e.message}`).join(', '));
            } else {
                setError(data?.message || 'Login failed');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4 font-semibold">
            <div className="w-full max-w-sm">

                <h2 className="text-2xl font-semibold text-gray-800">
                    Welcome Back Glad <br /> to see you, Again!
                </h2>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
                        <FaUser className="text-gray-400 mr-2" />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Username"
                            className="flex-1 outline-none bg-transparent"
                            required
                        />
                    </div>

                    <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2">
                        <FaLock className="text-gray-400 mr-2" />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="flex-1 outline-none bg-transparent"
                            required
                        />
                    </div>

                    <div className="text-right">
                        <button type="button" className="text-gray-500 text-sm hover:underline">
                            Forgot password?
                        </button>
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Don’t have an account?{' '}
                    <a href="/signup" className="font-semibold hover:underline">
                        Sign Up
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Login;
