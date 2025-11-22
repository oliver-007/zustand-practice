import type { StateCreator } from "zustand";
import type { ICartSlice } from "./cart.types";

export const cartSlice: StateCreator<ICartSlice> = (set, get) => ({
  cartList: [],
  addToCart: (pId) => {
    const prevList = get().cartList;
    set({ cartList: [...prevList, pId] });
  },
  removeFromCart: (pId) => {
    const prevList = get().cartList;
    const afterRemovingFilteredCartList = prevList.filter((id) => pId !== id);
    set({ cartList: afterRemovingFilteredCartList });
  },
  removeAllItems: () => {
    set({ cartList: [] });
  },
});
