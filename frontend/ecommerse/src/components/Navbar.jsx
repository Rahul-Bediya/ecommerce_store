import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
19
export default function Navbar() {
    const { user, logout } = useAuth();
    const { items } = useCart();
    return (
        <nav className="border-b sticky top-0 bg-white/80 backdrop-blur z-10">
            <div className="max-w-6xl mx-auto p-4 flex items-center gap-4">
                <Link to="/" className="font-bold text-xl">Kredo Store</Link>
                <Link to="/products" className="ml-4">Products</Link>
                <div className="ml-auto flex items-center gap-3">
                    <Link to="/cart">Cart ({items.length})</Link>
                    {user ? (
                        <>
                            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
                            <Link to="/orders">Orders</Link>
                            <button onClick={logout} className="px-3 py-1 rounded 
border">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}