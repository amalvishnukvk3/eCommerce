import React, { useEffect, useState } from "react";

function Cartpage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const increaseQty = (index) => {
    const updatedCart = cart.map((item, i) =>
      i === index ? { ...item, qty: item.qty + 1 } : item
    );

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const decreaseQty = (index) => {
    const updatedCart = cart.map((item, i) =>
      i === index && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    );

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-8">
        Shopping Cart
      </h1>

      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">
            Your cart is empty
          </p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 object-cover rounded"
                />

                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-500">₹{item.price}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">

                <button
                  onClick={() => decreaseQty(index)}
                  className="px-3 bg-gray-200 rounded"
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => increaseQty(index)}
                  className="px-3 bg-gray-200 rounded"
                >
                  +
                </button>

              </div>

              {/* Price */}
              <p className="font-semibold">
                ₹{item.price * item.qty}
              </p>

              {/* Remove */}
              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))
        )}

        {/* Total */}
        {cart.length > 0 && (
          <div className="text-right mt-6 text-xl font-bold">
            Total: ₹{totalPrice}
          </div>
        )}

      </div>
    </div>
  );
}

export default Cartpage;