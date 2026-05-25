import { useContext, useState } from "react";
import ProductCard from "./ProductCard";
import { ThemeContext } from "../../Context/ThemeContext";
import useFetch from "../../firebaseHooks/useFetch";
import { SearchContext } from "@/Context/SearchContext";

const ProductGrid = () => {
  const { theme } = useContext(ThemeContext);
  const { products, isPending } = useFetch("products");
  const { search } = useContext(SearchContext);

  const filteredProducts =
    products?.filter((product) =>
      product.Name
        .toLowerCase()
        .includes(search.toLowerCase())
    ) || [];

  return (
    <div
      className={`h-full md:h-4/5 w-10/12 flex flex-wrap justify-evenly gap-3 mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none bg-[#ced4da] ${
        theme && "darkContainer"
      }`}
    >
      {isPending && <p>Loading...</p>}

      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          item={product}
        />
      ))}
    </div>
  );
};
 
export default ProductGrid;