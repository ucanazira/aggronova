import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import searchReducer from "./searchSlice"; // ⬅️ tambahkan ini

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer, // ⬅️ dan ini
  },
});

export default store;
