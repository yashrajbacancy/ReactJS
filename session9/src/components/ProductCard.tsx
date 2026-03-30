import React from "react";
import { useDispatch } from "react-redux";
import { add_to_cart, remove_from_cart } from "../redux/cartActions";
import type { CartItem, Product } from "../types";

type props={
  product:Product,
  inCart:CartItem | undefined
}

const ProductCard = React.memo(({ product, inCart }:props) => {
  const dispatch = useDispatch();
  console.count(`ProductCard Rendered ${product.title}`);

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>

      {inCart ? (
        <div className="qty">
          <button onClick={() => dispatch(remove_from_cart(product.id))}>-</button>
          <span>{inCart.quantity}</span>
          <button onClick={() => dispatch(add_to_cart(product))}>+</button>
        </div>
      ) : (
      <button
        disabled={product.stock === 0}
        onClick={() => dispatch(add_to_cart(product))}
      >
        Add to Cart
      </button>
       )} 
    </div>
  );
});

export default ProductCard;
