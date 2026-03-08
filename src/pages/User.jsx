// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const categories = ["Food", "Electronics", "Vegetables", "Fruits"];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(stored);
  }, []);

  const addToCart = (product) => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = storedCart.find((p) => p.name === product.name);

    let updated;

    if (exist) {
      updated = storedCart.map((p) =>
        p.name === product.name ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updated = [...storedCart, { ...product, qty: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updated));
  };

  let filtered = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category === "All" ? true : p.category === category
    );

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          Shop Products
        </h1>

        {/* VIEW CART BUTTON */}
        <button
          onClick={() => navigate("/cart")}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg"
        >
          View Cart 🛒
        </button>

      </div>

      {/* SEARCH + FILTER */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 mb-10">

        <input
          type="text"
          placeholder="Search product..."
          className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option value="All">All Categories</option>

          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option value="">Sort by price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>

      </div>

      {/* PRODUCT GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {filtered.length === 0 ? (
          <p className="col-span-3 text-center text-gray-500">
            No products found
          </p>
        ) : (
          filtered.map((p, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4"
            >

              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-48 w-full object-contain rounded-lg"
                />
              ) : (
                <div className="h-48 w-full flex items-center justify-center bg-gray-200 rounded-lg text-gray-500">
                  No Image
                </div>
              )}

              <h2 className="text-xl font-semibold mt-3">
                {p.name}
              </h2>

              <p className="text-gray-500">{p.category}</p>

              <p className="text-2xl font-bold text-green-600 mt-2">
                ₹{p.price}
              </p>

              <button
                onClick={() => addToCart(p)}
                className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
              >
                Add To Cart
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default User;