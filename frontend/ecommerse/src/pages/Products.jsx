import React, { useEffect, useState } from 'react';
import api from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
export default function Products() {
    const [data, setData] = useState({ items: [], page: 1, pages: 1, total: 0 });
    const [q, setQ] = useState('');
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');
    const load = async (page = 1) => {
        const params = { page, q, min: min || 0, max: max || 999999 };
        const { data } = await api.get('/api/products', { params });
        setData(data);
    };
    useEffect(() => { load(); }, []);

    return (
        

        <div className="max-w-7xl mx-auto px-4">
            {/* Search + Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
                <input
                    className="flex-1 min-w-[200px] border rounded-full px-4 py-2 shadow-sm focus:ring-2 focus:ring-pink-400 outline-none"
                    placeholder="🔍 Search products"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />
                <input
                    className="w-28 border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-pink-400 outline-none"
                    placeholder="Min"
                    value={min}
                    onChange={(e) => setMin(e.target.value)}
                />
                <input
                    className="w-28 border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-pink-400 outline-none"
                    placeholder="Max"
                    value={max}
                    onChange={(e) => setMax(e.target.value)}
                />
                <button
                    className="bg-black text-white px-6 py-2 rounded-lg shadow-md hover:bg-yellow-600 transition"
                    onClick={() => load()}
                >
                    Apply
                </button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.items.map((p) => (
                    <div
                        key={p._id}
                        className="bg-white rounded-xl shadow-lg overflow-hidden border hover:shadow-2xl transition"
                    >
                        {/* Big Image */}
                        <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                            <img
                                src={"/tshirt (7).jpg"}
                                alt={p.name}
                                className="object-cover h-full w-full"
                            /> 
                            {/* <img
                                src={
                                    p.image
                                        ? p.image // from DB
                                        : "tshirt(1).jpg" // from public/images/
                                }
                                alt={p.name}
                                className="object-cover h-full w-full"
                                onError={(e) => {
                                    e.target.onerror = null; // prevent infinite loop
                                    e.target.src = "/tshirt (7).jpg"; // fallback default from public
                                }}
                            />
                            {/* <img src="/tshirt (7).jpg" alt="Logo" /> */}

                        </div>
                        {/* Details */}
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-800 truncate">{p.name}</h3>
                            <p className="text-gray-500 text-sm mb-2">{p.category}</p>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-yellow-600 text-lg">₹{p.price}</span>
                                <button className="bg-black text-white px-3 py-1 rounded-lg text-sm hover:bg-yellow-600 transition">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex gap-2 justify-center mt-8">
                {Array.from({ length: data.pages }, (_, i) => i + 1).map((n) => (
                    <button
                        key={n}
                        className={`px-4 py-2 rounded-lg border shadow-sm transition ${n === data.page
                            ? "bg-black text-white"
                            : "bg-yellow-600 hover:bg-gray-100"
                            }`}
                        onClick={() => load(n)}
                    >
                        {n}
                    </button>
                ))}
            </div>
        </div>

    );
}