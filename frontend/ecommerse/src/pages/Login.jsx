import React, { useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
export default function Login() {

    const [form, setForm] = useState({ email: '', password: '' });
    const [err, setErr] = useState('');
    const { login } = useAuth();
    const nav = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        try {
            const { data } = await api.post('/api/auth/login', form);
            login(data.user, data.token);
            nav('/');
        } catch (e) {
            setErr(e.response?.data?.message || 'Login failed');
        }
    };
    return (
        <form
            onSubmit={submit}
            className="max-w-md mx-auto space-y-4 bg-white shadow-xl rounded-2xl p-8 border border-pink-100"
        >
            <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>
            {err && <div className="text-red-600 text-center">{err}</div>}

            <input
                type="email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
                type="password"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:outline-none"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button
                className="w-full bg-pink-500 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-pink-600 transition-all"
            >
                Login
            </button>
        </form>

    );
}