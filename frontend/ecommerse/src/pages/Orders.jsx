import React, { useEffect, useState } from 'react';
import api from '../api/client';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    useEffect(() => {
        (async () => {
            const { data } = await api.get('/api/orders/my');
            setOrders(data);
        })
        ();
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">My Orders</h2>
            <div className="space-y-4">
                {orders.map(o => (
                    <div key={o._id} className="border p-3 rounded">
                        <div className="flex justify-between"><div className="fontsemibold">Order #{o._id.slice(-6)}</div>
                            <div>Status: {o.status}</div>
                        </div>
                        <div className="text-sm text-gray-600">Total: ₹{o.totalAmount}</div>
                        <ul className="list-disc ml-6 mt-2">
                            {o.items.map(it => (
                                <li key={it.product._id}>{it.product.name} × {it.quantity}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}