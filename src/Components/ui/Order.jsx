import { UserContext } from "@/Context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import { useNavigate } from "react-router";
import useAuthState from "@/firebaseHooks/useAuthState";
import useFetch from "@/firebaseHooks/useFetch";
import OrderCard from "./OrderCard";
import { Link } from "react-router";
const Order = () => {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const authLoading = useAuthState();
  const { products:orders, isPending } = useFetch("orders");
  const [myOrders,setMyOrders]=useState(null);
  useEffect(()=>{
    if(!user&&!authLoading){
        navigate("/login")
    }
  },[user,authLoading])
  useEffect(()=>{
    if(orders&&!isPending&&user){
    setMyOrders(orders.filter((order)=>{return order.userId==user.uid}))}
  },[orders,isPending,authLoading])

    return (
            <div className={`h-full md:h-4/5 w-10/12 flex flex-col gap-3 mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none bg-[#ced4da] ${theme && "darkContainer"}`}>
              <h1 className={`text-xl font-extrabold mb-1 ${theme?"text-red-600":"text-red-600"} lg:text-2xl lg:ml-4 lg:mt-2`}>My Orders</h1>
            {isPending&&<p>Loading...</p>}
            {myOrders &&
        myOrders.map((orderProduct) => (
          <Link to={`/orderdetails/`+orderProduct.id} className="w-full h-fit">
          <OrderCard key={orderProduct.id} OrderId={orderProduct.id} className="w-full" />
          </Link>
        ))} 
            
        </div>
    );
};
export default Order;
