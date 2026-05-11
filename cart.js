import React from "react";

function Cart() {
  return (
    <div className="container">
      <h1>Your Cart</h1>

      <div className="cart-box">
        <p>Product Name</p>
        <p>Price: ₹1999</p>

        <button>Place Order</button>
      </div>
    </div>
  );
}

export default Cart;