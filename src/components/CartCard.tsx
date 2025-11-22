import { useRootStore } from "../store/Store";

const CartCard = ({ addedProduct }: any) => {
  console.log("added product : ", addedProduct);

  const removeFromCart = useRootStore((state) => state.removeFromCart);

  return (
    <div className="flex justify-between items-center p-5 border rounded-lg border-zinc-500">
      <div className=" size-[100px] ">
        <img src={addedProduct.thumbnail} alt={addedProduct.title} />
      </div>
      <div>
        <p> {addedProduct.title} </p>
        <p> {addedProduct.description} </p>
      </div>

      <button
        onClick={() => removeFromCart(addedProduct.id)}
        type="button"
        className="bg-rose-500/50 hover:bg-rose-600/50 p-3 rounded-lg cursor-pointer capitalize "
      >
        {" "}
        remove{" "}
      </button>
    </div>
  );
};

export default CartCard;
