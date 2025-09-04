

import React, { useEffect, useState } from "react";
import api from "../api/client";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [statusMap, setStatusMap] = useState({});

  const load = async () => {
    try {
      const { data } = await api.get("/api/orders");
      setOrders(data);
    } catch (err) {
      console.error("Failed to load orders:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id) => {
    try {
      const status = statusMap[id];
      await api.put(`/api/orders/${id}/status`, { status });
      load();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  return (
    <div className="space-y-4">
      {orders.map((o) => (
        <div
          key={o._id}
          className="border p-4 rounded-lg shadow-sm bg-white"
        >
          {/* Header */}
          <div className="flex justify-between items-center">
            <div className="font-semibold">
              Order #{o._id.slice(-6)} —{" "}
              {o.user ? `${o.user.name} (${o.user.email})` : "Unknown User"}
            </div>
            <div className="text-sm text-gray-600">
              Current:{" "}
              <span className="font-medium text-pink-600">{o.status}</span>
            </div>
          </div>

          {/* Items */}
          <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
            {o.items.map((it) => (
              <li key={it._id}>
                {it.product
                  ? `${it.product.name} × ${it.quantity}`
                  : `Unknown Product × ${it.quantity}`}
              </li>
            ))}
          </ul>

          {/* Status Update */}
          <div className="mt-3 flex gap-2 items-center">
            <select
              className="border rounded-lg px-3 py-1 focus:ring-2 focus:ring-pink-400 outline-none"
              value={statusMap[o._id] || o.status}
              onChange={(e) =>
                setStatusMap((s) => ({ ...s, [o._id]: e.target.value }))
              }
            >
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
            <button
              className="bg-pink-500 text-white px-4 py-1 rounded-lg shadow hover:bg-pink-600 transition"
              onClick={() => update(o._id)}
            >
              Update
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
