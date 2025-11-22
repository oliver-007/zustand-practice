import axios from "axios";
import type { IProductSlice } from "./product.types";
import type { StateCreator } from "zustand";

export const productSlice: StateCreator<IProductSlice> = (set, get) => ({
  products: [],
  isLoading: false,
  fetchProducts: async () => {
    const productState = get();
    if (productState.products.length > 0) return;
    set({ isLoading: true });
    try {
      const res = await axios.get("https://dummyjson.com/products");
      set({ products: res.data.products, isLoading: false });
    } catch (error) {
      console.log(error);
    } finally {
      set({ isLoading: false });
    }
  },
});
