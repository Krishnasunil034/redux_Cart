import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "Cart",
  initialState: {
    cartData: [],
  },
  reducers: {
    addToCart: (state, argFromComp) => {
      let existingCartItem = state.cartData.find(
        (eachData) => eachData.id == argFromComp.payload.id,
      );

      if (existingCartItem) {
        existingCartItem.quantity++;
        existingCartItem.totalPrice =
          existingCartItem.quantity * existingCartItem.price;

        let remainingItems = state.cartData.filter(
          (eachData) => eachData.id != argFromComp.payload.id,
        );

        state.cartData = [...remainingItems, existingCartItem];
      } else {
        state.cartData.push({
          ...argFromComp.payload,
          quantity: 1,
          totalPrice: argFromComp.payload.price,
        });
      }
    },

    reduceQuantity: (state, argFromComp) => {
      let existingCartItem = state.cartData.find(
        (eachData) => eachData.id == argFromComp.payload.id,
      );

      if (existingCartItem) {
        existingCartItem.quantity--;
        existingCartItem.totalPrice =
          existingCartItem.quantity * existingCartItem.price;

        let remainingItems = state.cartData.filter(
          (eachData) => eachData.id != argFromComp.payload.id,
        );

        state.cartData = [...remainingItems, existingCartItem];
      }
    },
    removeItem: (state, argFromComp) => {
      let remainingItems = state.cartData.filter(
        (eachData) => eachData.id != argFromComp.payload.id,
      );
      state.cartData = remainingItems;
    },
    emptyCart: (state) => {
      state.cartData = [];
    },
  },
});

export const { addToCart, reduceQuantity ,removeItem,emptyCart} = CartSlice.actions;
export default CartSlice.reducer;
