
import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import api from '../api/client';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { items, clear, total } = useCart();
  const [address, setAddress] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const place = async () => {
    console.log("Placing order...", items, address);

    try {
      // map items to match backend format
      const orderItems = items.map(i => ({
        product: i.product?._id || i._id,
        quantity: i.quantity
      }));

      // send request with auth header
      const res = await api.post(
        '/api/orders',
        {
          items: orderItems,
          address,
          totalAmount: total
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}` // ✅ send JWT
          }
        }
      );

      console.log("Order placed:", res.data);

      clear();
      nav('/orders'); // ✅ matches backend route
    } catch (e) {
      console.error("Order error:", e);
      setErr(e.response?.data?.message || 'Order failed');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-2">Checkout</h2>
      <div className="mb-2">Total: ₹{total}</div>

      <textarea
        className="w-full border p-2"
        placeholder="Delivery address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      {err && <div className="text-red-600">{err}</div>}

      <button
        className="mt-3 px-4 py-2 border rounded w-full bg-blue-500 text-white hover:bg-blue-600"
        onClick={place}
        disabled={!address || items.length === 0}
      >
        Place Order
      </button>
    </div>
  );
}
