import React from "react";
import { useCart, type Product } from "../context/CartContext";
type Props = {
  product: Product;
  handleAddToCart: (product: Product) => void;
  handleRemoveFromCart:(product:Product)=>void;
  inCart: ReturnType<typeof useCart>["cart"][0] | undefined;
};

const ProductCard = React.memo(({ product, handleAddToCart, handleRemoveFromCart, inCart }: Props) => {
    console.count(`ProductCard Rendered ${product.title }`);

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
      <button
        disabled={product.stock === 0}
        onClick={() => handleAddToCart(product)}
      >
        Add to Cart
      </button>
       )} 
    </div>
  );
});

export default ProductCard;
