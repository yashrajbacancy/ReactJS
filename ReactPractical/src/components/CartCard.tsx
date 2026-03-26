import { type CartItem, type Product } from "../context/CartContext";
import React from "react";
type Props = {
  item: CartItem;
  handleAddToCart: (product: Product) => void;
  handleRemoveFromCart: (product: CartItem) => void;
};

const CartCard = React.memo(
  ({ item, handleAddToCart, handleRemoveFromCart }: Props) => {
    console.count(`CartCard Rendered ${item.title }`);
    return (
      <div className="cart-card">
        <h4>{item.title}</h4>

        <div>
          <button onClick={() => handleRemoveFromCart(item)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => handleAddToCart(item)}>+</button>
        </div>
      </div>
    );
  },
);

export default CartCard;
