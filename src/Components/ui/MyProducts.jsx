import { UserContext } from "@/Context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import { Link, useNavigate } from "react-router";
import useAuthState from "@/firebaseHooks/useAuthState";
import useFetch from "@/firebaseHooks/useFetch";
import MyProductCard from "./myProductCard";
import { SearchContext } from "@/Context/SearchContext";

const MyProducts = () => {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const authLoading = useAuthState();
  const { products, isPending } = useFetch("products");
  const [myProducts,setMyProducts]=useState(null);
  const {search}=useContext(SearchContext)
  useEffect(()=>{
        if(!user&&!authLoading){
        navigate("/login")
    }
  },[user,authLoading])
  useEffect(()=>{
    setMyProducts(products.filter((product)=>{return product.User==user.uid}))
  },[products])
  
  const filteredProducts =
    myProducts?.filter((product) =>
      product.Name
        .toLowerCase()
        .includes(search.toLowerCase())
    ) || [];

  return (
    <div
      className={`h-full md:h-4/5 w-10/12 flex flex-col mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none bg-[#ced4da] ${theme && "darkContainer"}`}
    >
      <h1 className={`text-xl font-extrabold mb-1 ${theme?"text-red-600":"text-red-600"} lg:text-2xl lg:ml-4 lg:mt-2`}>My Products</h1>
      <div className="h-full w-full flex-1 flex flex-wrap justify-evenly gap-3 mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none">
      {isPending && <p>Loading...</p>}

      {filteredProducts.map((product) => (
        <MyProductCard
          key={product.id}
          item={product}
        />
      ))}
      </div>
        <Link to="/addProduct" className={`ml-auto mb-4 mr-auto md:ml-auto md:mr-4 ${theme?"bg-slate-200 text-black":"bg-white"} py-2 px-3 font-semibold rounded hover:bg-red-500 hover:text-white duration-200 ease-linear`}>Add a New Product</Link>
    </div>
  );
};
export default MyProducts;
