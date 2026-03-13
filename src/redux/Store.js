import { configs } from "@eslint/js";
import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./slices/CartSlice";
import ProductSlice from "./slices/ProductSlice";
import WhishlistSlice from "./slices/WhishlistSlice";

const store = configureStore({
  reducer: {
    CartReducer: CartSlice,
    WhishlistReducer: WhishlistSlice,
    ProductReducer: ProductSlice,
  },
});

export default store;
