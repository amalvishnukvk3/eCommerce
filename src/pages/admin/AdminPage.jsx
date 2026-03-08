import React, { useState } from "react";
import { Link } from "react-router-dom";

function AdminPage() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  const categories = ["Food", "Electronics", "Vegetables", "Fruits"];

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();




    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

    const updatedProducts = [...storedProducts, product];

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setProduct({
      name: "",
      price: "",
      category: "",
      stock: "",
      image: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">Add Product</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
      >
        <input
        required
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          required
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* CATEGORY DROPDOWN */}
        <select
          required
          name="category"
          value={product.category}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select Category</option>

          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          required
          type="number"
          name="stock"
          placeholder="Stock"
          value={product.stock}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          required
          type="text"
          name="image"
          placeholder="Image URL"
          value={product.image}
          onChange={handleChange}
          className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Add Product
        </button>
      </form>

      <Link
        to={"/showproduct"}
        className="mt-6 text-blue-600 font-semibold hover:underline"
      >
        Show All Products
      </Link>
    </div>
  );
}

export default AdminPage;