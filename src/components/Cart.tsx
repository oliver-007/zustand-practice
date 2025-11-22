import { useRootStore } from "../store/Store";
import CartCard from "./CartCard";

const Cart = () => {
  const products = useRootStore((state) => state.products);
  const cartList = useRootStore((state) => state.cartList);
  const removeAllItems = useRootStore((state) => state.removeAllItems);
  console.log("cart list from cart page : ", cartList);

  const cartProductListAccToId = products.filter((product) =>
    cartList.includes(product.id)
  );

  return (
    <div className="bg-orange-200 size-full px-5 ">
      <p className="w-full text-center">Cart</p>
      <button
        onClick={() => removeAllItems()}
        type="button"
        className="bg-rose-500/50 p-3 capitalize rounded-lg hover:bg-rose-600/80 hover:text-white cursor-pointer "
      >
        remove all items
      </button>
      <div className="space-y-5 my-5">
        {cartProductListAccToId && cartProductListAccToId.length > 0 ? (
          cartProductListAccToId.map((addedItem) => (
            <CartCard key={addedItem.id} addedProduct={addedItem} />
          ))
        ) : (
          <div className=" flex items-center justify-center  ">
            {" "}
            <p className="capitalize font-bold"> no product added yet </p>{" "}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
