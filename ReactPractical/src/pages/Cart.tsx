import React from "react";
import { useCart } from "../context/CartContext";
import CartCard from "../components/CartCard";

const Cart = () => {
  const {cart,cartTotal, handleAddToCart, handleRemoveFromCart } = useCart();
  return (
    <>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Empty</p>
      ) : (
        cart.map((item) => (
          <CartCard
            key={item.id}
            item={item}
            handleAddToCart={handleAddToCart}
            handleRemoveFromCart={handleRemoveFromCart}
          />
        ))
      )}

      <h3>Total: ₹{cartTotal}</h3>
    </>
  );
};

export default Cart;
