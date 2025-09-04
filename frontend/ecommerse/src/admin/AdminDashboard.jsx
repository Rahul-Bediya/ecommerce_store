import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
export default function AdminDashboard() {
    const [stats, setStats] = useState({
        products: 0, orders: 0, users: 0,
        pending: 0
    });
    useEffect(() => {
        (async () => {
            try {
                const [prods, ords, users] = await Promise.all([
                    api.get('/api/products'),
                    api.get('/api/orders'),
                    api.get('/api/auth/users')
                ]);
                const pending = ords.data.filter((o) => o.status === 'Pending').length;
                setStats({
                    products: prods.data.total, orders: ords.data.length, users:
                        users.data.length, pending
                });

            } catch (e) {
                console.error(e);
            }
        })();
    }, []);
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-6">Admin Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="border rounded p-4 text-center bg-gray-50">
                    <div className="text-3xl font-bold">{stats.products}</div>
                    <div className="text-gray-600">Products</div>
                </div>
                <div className="border rounded p-4 text-center bg-gray-50">
                    <div className="text-3xl font-bold">{stats.orders}</div>
                    <div className="text-gray-600">Orders</div>
                </div>
                <div className="border rounded p-4 text-center bg-gray-50">
                    <div className="text-3xl font-bold">{stats.users}</div>
                    <div className="text-gray-600">Users</div>
                </div>
                <div className="border rounded p-4 text-center bg-gray-50">
                    <div className="text-3xl font-bold">{stats.pending}</div>
                    <div className="text-gray-600">Pending Orders</div>
                </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                <Link to="/admin/products" className="border rounded p-6 text-center 
hover:bg-gray-100">Manage Products</Link>
                <Link to="/admin/orders" className="border rounded p-6 text-center 
hover:bg-gray-100">Manage Orders</Link>
            </div>
        </div>
    );
}