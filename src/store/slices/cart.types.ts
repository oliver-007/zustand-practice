export interface ICartSlice {
  cartList: any[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  removeAllItems: () => void;
}
