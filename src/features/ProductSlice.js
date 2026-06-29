import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  product: {},
};

const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    getProducts(state, action) {
      state.products = action.payload;
    },
    getProduct(state, action) {
      state.product = action.payload;
      console.log("state ===>", state.product);
      console.log("action.payload ===>", action.payload);
    },
    resetProduct(state, action) {
        state.product = {}
    }
  },
});

export const { getProducts, getProduct, resetProduct } = ProductSlice.actions;
export default ProductSlice.reducer;
