import { useRootStore } from "../store/Store";

const ProductCard = ({ product }: any) => {
  const addToCart = useRootStore((state) => state.addToCart);

  return (
    <div className="shadow-sm hover:shadow-xl  shadow-sky-500 p-5 bg-slate-300 ">
      <div className="size-[200px] ">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div>
        <p> {product.title} </p>
        <p> {product.category} </p>
        <p> {product.description} </p>
      </div>
      <div>
        <button
          onClick={() => addToCart(product.id)}
          type="button"
          className="capitalize border-blue-400 border px-3 py-2 cursor-pointer bg-sky-200 hover:bg-sky-300 "
        >
          add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
