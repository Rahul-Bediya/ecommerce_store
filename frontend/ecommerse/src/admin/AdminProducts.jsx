

import React, { useEffect, useState } from "react";
import api from "../api/client.js";

export default function AdminProducts() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: null, // file object
  });

  const load = async () => {
    const { data } = await api.get("/api/products");
    setList(data.items);
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    const payload = new FormData();
    payload.append("name", form.name);
    payload.append("description", form.description);
    payload.append("price", Number(form.price));
    payload.append("stock", Number(form.stock));
    payload.append("category", form.category);
    if (form.image) {
      payload.append("image", form.image);
    }

    await api.post("/api/products", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log(payload);

    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "",
      image: null,
    });
    load();
  };

  const del = async (id) => {
    await api.delete(`/api/products/${id}`);
    load();
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* CREATE PRODUCT FORM */}
      <div>
        <h3 className="font-semibold mb-2">Create Product</h3>
        <div className="space-y-2">
          <input
            className="border p-2 w-full"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            className="border p-2 w-full"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            className="border p-2 w-full"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border p-2 w-full"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
          {/* Category */}
          <input
            className="border p-2 w-full"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          {/* Image Upload */}
          <input
            type="file"
            accept="image/*"
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, image: e.target.files[0] || null })
            }
          />
          <button
            className="border px-3 py-1 bg-black text-white rounded"
            onClick={create}
            disabled={!form.name || !form.price || !form.stock}
          >
            Save
          </button>
        </div>
      </div>

      {/* PRODUCTS LIST */}
      <div>
        <h3 className="font-semibold mb-2">Products</h3>
        <div className="space-y-2">
          {list.map((p) => (
            <div
              key={p._id}
              className="border p-3 rounded flex items-center gap-3"
            >
              {p.image && (
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-gray-600">
                  ₹{p.price} • Stock {p.stock} • {p.category}
                </div>
              </div>
              <button
                className="border px-3 py-1 text-red-600"
                onClick={() => del(p._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
