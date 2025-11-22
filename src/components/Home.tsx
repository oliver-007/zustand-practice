import { useEffect } from "react";
import { useRootStore } from "../store/Store";
import ProductCard from "./ProductCard";

const Home = () => {
  const products = useRootStore((state) => state.products);
  const isLoading = useRootStore((state) => state.isLoading);
  const fetchProducts = useRootStore((state) => state.fetchProducts);

  console.log("prd: ", products);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="bg-orange-200 size-full ">
      {isLoading ? (
        <p className="flex items-center justify-center h-full capitalize">
          {" "}
          please wait ....{" "}
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          {products && products.length > 0 ? (
            products.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))
          ) : (
            <div>
              {" "}
              <p>no data found</p>{" "}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
