import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../context/CartContext.jsx';
export default function ProductDetails() {
    const { id } = useParams();
    const [p, setP] = useState(null);
    const { add } = useCart();
    useEffect(() => {
        (async () => {
            const { data } = await api.get(`/api/products/${id}`); setP(data);
        })();
    }, [id]);
    if (!p) return 'Loading...';
    return (
        <div className="grid md:grid-cols-2 gap-6">
            <img src={p.image || 'tshirt(2).jpg'} alt={p.name}
                className="w-full rounded" />
            <div>
                <h2 className="text-2xl font-semibold">{p.name}</h2>
                <p className="text-gray-600">{p.description}</p>

                <div className="mt-2 font-bold text-xl">₹{p.price}</div>
                <div className="text-sm text-gray-600">Stock: {p.stock}</div>
                <button className="mt-4 px-4 py-2 border rounded" onClick={() => add(p,1)} disabled={p.stock === 0}>Add to Cart</button>
            </div>
        </div>
    );
}