import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "../features/ProductSlice.js";

export const store = configureStore({
  reducer: {
    products: ProductReducer,
  },
});
