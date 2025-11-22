export interface IProductSlice {
  products: any[];
  isLoading: boolean;
  fetchProducts: () => Promise<void>;
}
