import { useCart, type Product } from "../context/CartContext";
type Props={
    product:Product
}
export default function ProductCard({ product:product }:Props) {
  const { cart, handleAddToCart, handleRemoveFromCart } = useCart();

  const inCart = cart.find((item) => item.id === product.id);

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>

      {inCart ? (
        <div className="qty">
          <button onClick={() => handleRemoveFromCart(product)}>-</button>
          <span>{inCart.quantity}</span>
          <button onClick={() => handleAddToCart(product)}>+</button>
        </div>
      ) : (
        <button disabled={product.stock===0} onClick={() => handleAddToCart(product)}>
          Add to Cart
        </button>
      )}
    </div>
  );
}