import React from 'react';
import { Link } from 'react-router-dom';
export default function ProductCard({ p }) {
    return (
        <div className="border rounded-lg p-4">
            <img src={p.image || 'https://source.unsplash.com/160x160/?cricket Bats'} alt={p.name}
                className="w-full h-40 object-cover rounded" />
            <div className="mt-2 font-semibold">{p.name}</div>
            <div className="text-sm text-gray-600 line-clamp-2">{p.description}</div>
            <div className="mt-2 font-bold">₹{p.price}</div>
            <Link to={`/products/${p._id}`} className="mt-2 inline-block px-3 py-1 
border rounded">View</Link>
        </div>
    );
}
