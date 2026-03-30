import { useSelector } from "react-redux";
import CartCard from "../components/CartCard";
import type { CartItem } from "../types";
import type { StateType } from "../redux/store";
function Cart() {
  const cartItems = useSelector<StateType,CartItem[]>((store) => store.cart?store.cart.items:[]);
  const cartTotal = useSelector<StateType,number>((store) => store.cart?store.cart.totalAmount:0);
  console.log(cartItems)
console.log(cartTotal)
  return (
    <>
      {cartItems.map((p:CartItem) => (
        <CartCard item={p} />
      ))}
      <h2>Total: {parseFloat(cartTotal.toFixed(2))} </h2>
    </>
  );
}

export default Cart;
