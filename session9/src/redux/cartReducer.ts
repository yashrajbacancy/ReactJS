import type { CartItem } from "../types";
import { ADD_TO_CART, REMOVE_FROM_CART, CLEAR_CART } from "./actionTypes";
import type { CartActions } from "./cartActions";

const temp = localStorage.getItem("cart");
const parsedCart = temp ? JSON.parse(temp) : null;

export type InitialState = {
  items: CartItem[];
  totalAmount: number;
  totalCount: number;
};

const initialState = {
  items: parsedCart ? parsedCart.items : [],
  totalAmount: parsedCart ? parsedCart.totalAmount : 0,
  totalCount: parsedCart ? parsedCart.totalCount : 0,
};
localStorage.setItem("cart",JSON.stringify(initialState))

// type ADD_TO_CART_Action={
//   type:string,
//   payload:Product
// }

// type REMOVE_FROM_CART_Action={
//   type:string,
//   payload:number,
// }

function cartReducer(state: InitialState = initialState, action: CartActions) {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingItem = state.items.find(
        (p: CartItem) => p.id === action.payload.id,
      );

      if (existingItem) {
        const updatedCart = {
          ...state,
          items: state.items.map((item: CartItem) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
          totalAmount: state.totalAmount + action.payload.price,
          totalCount: state.totalCount + 1,
        };
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        return updatedCart;
      } else {
        const updatedCart = {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
          totalAmount: state.totalAmount + action.payload.price,
          totalCount: state.totalCount + 1,
        };
        localStorage.setItem("cart", JSON.stringify(updatedCart));

        return updatedCart;
      }
    }
    case REMOVE_FROM_CART: {
      const existingItem = state.items.find(
        (p: CartItem) => p.id === action.payload,
      );
      if (!existingItem) return;

      if (existingItem.quantity > 1) {
        const updatedCart = {
          ...state,
          items: state.items.map((item: CartItem) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          ),
          totalAmount: state.totalAmount - existingItem.price,
          totalCount: state.totalCount - 1,
        };
        localStorage.setItem("cart", JSON.stringify(updatedCart));

        return updatedCart;
      } else {
        const updatedCart = {
          ...state,
          items: state.items.filter((p: CartItem) => p.id !== action.payload),
          totalAmount: state.totalAmount - existingItem.price,
          totalCount: state.totalCount - 1,
        };
        localStorage.setItem("cart", JSON.stringify(updatedCart));

        return updatedCart;
      }
    }
    case CLEAR_CART:
      const updatedCart = {
        ...state,
        items: [],
        totalAmount: 0,
        totalCount: 0,
      };
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;

    default:
      return state;
  }
}

export default cartReducer;
