import { create } from "zustand";
import type { IProductSlice } from "./slices/product.types";
import { productSlice } from "./slices/productSlice";
import { cartSlice } from "./slices/cartSlice";
import type { ICartSlice } from "./slices/cart.types";
import { persist } from "zustand/middleware";

type RootStoreType = IProductSlice & ICartSlice;

export const useRootStore = create<RootStoreType>()(
  persist(
    (set, get, api) => ({
      ...productSlice(set, get, api),
      ...cartSlice(set, get, api),
    }),
    {
      name: "root-storage",
      partialize: (state) => ({
        cartList: state.cartList,
      }),
    }
  )
);
