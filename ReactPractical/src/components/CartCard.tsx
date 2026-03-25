import { useCart, type CartItem } from "../context/CartContext";
type Props={
    item:CartItem
}

export default function CartCard({ item:item }:Props) {
  const { handleAddToCart, handleRemoveFromCart } = useCart();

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
}