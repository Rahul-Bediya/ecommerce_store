import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';
export default function Cart() {
    const { items, remove, total } = useCart();
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
            {items.length === 0 && <div>Cart is empty</div>}
            <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                    <div key={product._id} className="flex items-center gap-4 border p-3 
rounded">
                        <img src={product.image || 'https://via.placeholder.com/80'} alt=""
                            className="w-20 h-16 object-cover rounded" />
                        <div className="flex-1">
                            <div className="font-semibold">{product.name}</div>
                            <div className="text-sm text-gray-600">Qty: {quantity}</div>
                        </div>
                        <div className="w-24 text-right">₹{product.price * quantity}</div>
                        <button className="px-3 py-1 border rounded"
                            onClick={() => remove(product._id)}>Remove</button>
                    </div>
                ))}
            </div>
            {items.length > 0 && (
                <div className="mt-6 flex justify-between items-center">
                    <div className="text-xl font-bold">Total: ₹{total}</div>
                    <Link to="/checkout" className="px-4 py-2 border rounded">Checkout</Link>
                    
                </div>
            )}
        </div>

    );
}