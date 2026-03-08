// @ts-nocheck
import React, { useState, useEffect } from "react";

function ShowAllProduct() {
  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("");

  const [deleteIndex, setDeleteIndex] = useState(null);

  const categories = ["Food", "Electronics", "Vegetables", "Fruits"];

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // OPEN EDIT MODAL
  const editProduct = (index) => {
    setProduct(products[index]);
    setEditIndex(index);
  };

  // UPDATE PRODUCT
  const updateProduct = (e) => {
    e.preventDefault();

    const updatedProducts = products.map((p, i) =>
      i === editIndex ? product : p
    );

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setEditIndex(null);
  };

  // DELETE MODAL
  const openDeleteModal = (index) => {
    setDeleteIndex(index);
  };

  const confirmDelete = () => {
    const updatedProducts = products.filter((_, i) => i !== deleteIndex);

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    setDeleteIndex(null);
  };

  const cancelDelete = () => {
    setDeleteIndex(null);
  };

  // SEARCH + FILTER + SORT
  let filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      categoryFilter === "All" ? true : p.category === categoryFilter
    );

  if (sortOrder === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8 flex flex-col items-center">

      {/* SEARCH + FILTER */}
      <div className="flex flex-wrap gap-4 mb-8 w-full max-w-6xl">

        <input
          type="text"
          placeholder="Search product..."
          className="border p-2 rounded flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((cat, index) => (
            <option key={index}>{cat}</option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort By Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>

      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">

        {filteredProducts.map((p, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg"
          >

            <img
              src={p.image}
              alt={p.name}
              className="h-40 w-full object-contain rounded"
            />

            <h2 className="text-xl font-semibold mt-3">{p.name}</h2>

            <p className="text-gray-600">Category: {p.category}</p>
            <p className="text-gray-600">Stock: {p.stock}</p>

            <p className="text-lg font-bold text-green-600 mt-2">
              ₹{p.price}
            </p>

            <div className="flex gap-2 mt-4">

              <button
                onClick={() => editProduct(index)}
                className="flex-1 bg-yellow-400 text-white py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => openDeleteModal(index)}
                className="flex-1 bg-red-500 text-white py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* EDIT MODAL */}
      {editIndex !== null && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-lg shadow-lg w-96">

            <h2 className="text-xl font-semibold mb-4 text-center">
              Edit Product
            </h2>

            <form onSubmit={updateProduct} className="space-y-3">

              <input
                name="name"
                value={product.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="price"
                type="number"
                value={product.price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              {/* ............. */}

                <select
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


              {/* ............ */}

              <input
                name="stock"
                type="number"
                value={product.stock}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                name="image"
                value={product.image}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <div className="flex gap-3 mt-4">

                <button
                  type="button"
                  onClick={() => setEditIndex(null)}
                  className="flex-1 bg-gray-400 text-white py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-blue-500 text-white py-2 rounded"
                >
                  Update
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* DELETE MODAL */}
      {deleteIndex !== null && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">

            <h2 className="text-xl font-semibold mb-4">
              Confirm Delete
            </h2>

            <p className="mb-6">
              Are you sure you want to delete this product?
            </p>

            <div className="flex justify-center gap-4">

              <button
                onClick={cancelDelete}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Yes Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default ShowAllProduct;