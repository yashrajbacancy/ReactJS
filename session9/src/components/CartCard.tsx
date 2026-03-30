import React from "react";
import { useDispatch } from "react-redux";
import { add_to_cart, remove_from_cart } from "../redux/cartActions";
import type { CartItem } from "../types";

type props={
    item:CartItem
}

const CartCard = React.memo(({ item }:props) => {
  const dispatch = useDispatch();

  console.count(`CartCard Rendered ${item.title}`);
  return (
    <div className="cart-card">
      <h4>{item.title}</h4>

      <div>
        <button onClick={() => dispatch(remove_from_cart(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(add_to_cart(item))}>+</button>
      </div>
    </div>
  );
});

export default CartCard;
