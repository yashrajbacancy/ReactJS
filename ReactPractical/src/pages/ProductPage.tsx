import React from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import type { Product } from "../context/CartContext";
function ProductPage({ products }: { products: Product[] }) {
  const { handleAddToCart, handleRemoveFromCart, cart } = useCart();
  return (
    <>
      <div className="grid">
        {products.map((p) => {
          const inCart = cart.find((item) => item.id === p.id);
          return (
            <ProductCard
              key={p.id}
              product={p}
              handleAddToCart={handleAddToCart}
              handleRemoveFromCart={handleRemoveFromCart}
              inCart={inCart}
            />
          );
        })}
      </div>
    </>
  );
}

export default ProductPage;
