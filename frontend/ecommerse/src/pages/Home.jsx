

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";
import { useCart } from "../context/CartContext.jsx";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/api/products", {
          params: { page: 1, limit: 8 },
        });
        setFeatured(data.items.slice(0, 4));
        setProducts(data.items);
      } catch (err) {
        console.error("Error loading products", err);
      }
    };
    load();
  }, []);

  return (
    <div className="w-full px-2 sm:px-4 lg:px-6">
      {/* Hero Section */}
      <section
        className="relative w-full h-[90vh] flex items-center px-8 lg:px-16 bg-gradient-to-b from-gray-100 via-gray-50 to-white"
        // style={{
        //   backgroundImage:
        //     "url('https://images.unsplash.com/photo-1602810318383-eeb7d0e1d5f1')",
        //   backgroundSize: "cover",
        //   backgroundPosition: "center right",
        // }}
        style={{
        backgroundImage: "url('/bg.jpg')", // ✅ image from public folder
        backgroundSize: "cover",
        backgroundPosition: "center right",
      }}
      >
        {/* Overlay (optional for better text readability) */}
        {/* <div className="absolute inset-0 bg-white/70 md:bg-gradient-to-r md:from-white md:via-white/80 md:to-transparent"></div> */}

        {/* Left Content */}
        <div className="relative z-10 md:w-1/2 text-left">
          <span className="px-4 py-1 text-sm bg-yellow-100 text-yellow-700 font-medium rounded-full">
            🌟 New Collection 2024
          </span>
          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Discover Your <br />
            <span className="text-orange-500">Perfect Style</span>
          </h1>
          <p className="mt-6 text-white text-lg max-w-xl">
            Explore our curated collection of premium fashion pieces designed to
            elevate your wardrobe. From timeless classics to contemporary trends.
          </p>

          <div className="mt-8 flex gap-6">
            <Link
              to="/products"
              className="px-8 py-3 bg-black text-white rounded-lg shadow hover:bg-gray-900"
            >
              Shop Collection
            </Link>
            <Link
              to="/products"
              className="px-8 py-3 bg-white border border-gray-300 rounded-lg shadow hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex gap-12 text-white">
            <div>
              <p className="text-3xl font-bold">10K+</p>
              <p className="text-sm">Happy Customers</p>
            </div>
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm">Premium Products</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.9★</p>
              <p className="text-sm">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl lg:text-4xl font-bold text-center">
          Featured Products
        </h2>
        <p className="mt-2 text-gray-600 text-center max-w-2xl mx-auto">
          Discover our handpicked selection of premium fashion pieces that define
          modern style and sophistication.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featured.map((p) => (
            <div
              key={p._id}
              className="bg-white border rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col relative"
            >
              {p.badge && (
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  {p.badge}
                </span>
              )}
              <img
                src={"/tshirt (7).jpg"}
                alt={p.name}
                className="rounded-lg w-full h-72 object-cover"
              />
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="text-gray-600 text-sm line-clamp-2">
                {p.description}
              </p>
              <p className="mt-2 text-lg font-bold text-yellow-600">
                ${p.price}
              </p>
              <button
                onClick={() => addToCart(p)}
                className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section className="bg-gray-50 py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-3xl lg:text-4xl font-bold">All Products</h2>
          <Link
            to="/products"
            className="text-orange-500 hover:underline font-medium"
          >
            View All →
          </Link>
        </div>
        <p className="mt-2 text-gray-600 max-w-xl">
          Browse our complete collection of products
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <div
              key={p._id}
              className="bg-white border rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col relative"
            >
              {p.badge && (
                <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1 rounded">
                  {p.badge}
                </span>
              )}
              <img
                src={p.image || "/tshirt (7).jpg"}
                alt={p.name}
                className="rounded-lg w-full h-72 object-cover"
              />
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="text-gray-600 text-sm line-clamp-2">
                {p.description}
              </p>
              <p className="mt-2 text-lg font-bold text-yellow-600">
                ${p.price}
              </p>
              <button
                onClick={() => addToCart(p)}
                className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
