import type { Product } from "../types";
import { ADD_TO_CART, CLEAR_CART, REMOVE_FROM_CART } from "./actionTypes";

export const add_to_cart = (product: Product) => {
  return {
    type: ADD_TO_CART,
    payload: product,
  };
};

export const remove_from_cart = (id: number) => {
  return {
    type: REMOVE_FROM_CART,
    payload: id,
  };
};

export const clear_cart = () => {
  return {
    type: CLEAR_CART,
  };
};

export type CartActions =
  | { type: typeof ADD_TO_CART; payload: Product }
  | { type: typeof REMOVE_FROM_CART; payload: number }
  | { type: typeof CLEAR_CART };

// type CartActions = ReturnType<typeof add_to_cart> | ReturnType<typeof remove_from_cart> | ReturnType<typeof clear_cart>
