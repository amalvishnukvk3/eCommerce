// // @ts-nocheck
// import React, { useState, useEffect } from "react";

// function Admin() {
//   const [products, setProducts] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   const categories = ["Food", "Electronics", "Vegetables", "Fruits"];

//   const [product, setProduct] = useState({
//     name: "",
//     price: "",
//     category: "",
//     stock: "",
//     image: "",
//   });

//   useEffect(() => {
//     const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
//     setProducts(storedProducts);
//   }, []);

//   const handleChange = (e) => {
//     setProduct({ ...product, [e.target.name]: e.target.value });
//   };

//   const deleteProduct = (index) => {
//     const updated = products.filter((_, i) => i !== index);
//     setProducts(updated);
//     localStorage.setItem("products", JSON.stringify(updated));
//   };

//   const editProduct = (index) => {
//     setProduct(products[index]);
//     setEditIndex(index);
//   };

//   const updateProduct = (e) => {
//     e.preventDefault();

//     const updated = products.map((p, i) =>
//       i === editIndex ? product : p
//     );

//     setProducts(updated);
//     localStorage.setItem("products", JSON.stringify(updated));

//     setEditIndex(null);

//     setProduct({
//       name: "",
//       price: "",
//       category: "",
//       stock: "",
//       image: "",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-10">

//       <h1 className="text-4xl font-bold text-center mb-10">
//         Admin Product Management
//       </h1>

//       {/* UPDATE FORM */}
//       {editIndex !== null && (
//         <form
//           onSubmit={updateProduct}
//           className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mb-10 space-y-4"
//         >

//           <h2 className="text-xl font-semibold text-center">
//             Update Product
//           </h2>

//           <input
//             name="name"
//             placeholder="Product Name"
//             value={product.name}
//             onChange={handleChange}
//             className="border rounded-lg p-2 w-full"
//           />

//           <input
//             type="number"
//             name="price"
//             placeholder="Price"
//             value={product.price}
//             onChange={handleChange}
//             className="border rounded-lg p-2 w-full"
//           />

//           {/* CATEGORY DROPDOWN */}
//           <select
//             name="category"
//             value={product.category}
//             onChange={handleChange}
//             className="border rounded-lg p-2 w-full"
//           >
//             <option value="">Select Category</option>

//             {categories.map((c) => (
//               <option key={c}>{c}</option>
//             ))}

//           </select>

//           <input
//             type="number"
//             name="stock"
//             placeholder="Stock"
//             value={product.stock}
//             onChange={handleChange}
//             className="border rounded-lg p-2 w-full"
//           />

//           <input
//             name="image"
//             placeholder="Image URL"
//             value={product.image}
//             onChange={handleChange}
//             className="border rounded-lg p-2 w-full"
//           />

//           <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg">
//             Update Product
//           </button>

//         </form>
//       )}













      {/* PRODUCT GRID */}
      {/* <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {products.length === 0 ? (
          <p className="text-center col-span-3 text-gray-500">
            No products available
          </p>
        ) : (
          products.map((p, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition"
            >

              <img
                src={p.image}
                alt={p.name}
                className="h-48 w-full object-cover rounded-lg"
              />

              <h2 className="text-xl font-semibold mt-3">
                {p.name}
              </h2>

              <p className="text-gray-500">{p.category}</p>

              <p className="text-gray-500">Stock: {p.stock}</p>

              <p className="text-2xl font-bold text-green-600 mt-1">
                ₹{p.price}
              </p>

              <div className="flex gap-3 mt-4">

                <button
                  onClick={() => editProduct(index)}
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(index)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div> */}

    </div>
  );
}

export default Admin;