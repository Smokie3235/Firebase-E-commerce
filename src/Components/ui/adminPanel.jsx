
import { UserContext } from "@/Context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import { useNavigate } from "react-router";
import useAuthState from "@/firebaseHooks/useAuthState";
import useFetch from "@/firebaseHooks/useFetch";
import OrderCard from "./OrderCard";
import { Link } from "react-router";
import AdminOrderCard from "./adminOrderCard";

const AdminPanel = () => {
      const { theme } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const authLoading = useAuthState();
  const { products: orders, isPending } = useFetch("orders");
  useEffect(() => {
    if (!user && !authLoading) {
      navigate("/login");
    }
  }, [user, authLoading]);
    return (
        <>
      <h1 className="mb-4 text-2xl font-bold ml-10 md:ml-18 lg:ml-32">
        Admin Panel
      </h1>
      <div
        className={
          (theme ? "darkContainer" : "") +
          " h-full md:h-4/5 w-10/12 flex flex-col gap-3 mx-auto rounded-md py-6 px-8 overflow-y-auto bg-[#ced4da]"
        }
      >
               <h1 className={`text-xl font-extrabold mb-1 ${theme?"text-red-600":"text-red-600"} lg:text-2xl lg:ml-4 lg:mt-2`}>Current Orders</h1>
      {isPending && <p>Loading...</p>}
      {orders &&
        orders.map((orderProduct) => (
          
            <AdminOrderCard
              key={orderProduct.id}
              OrderId={orderProduct.id}
              className="w-full h-fit"
            />
          
        ))}
    
        
      </div>
      </>
    )
}
 
export default AdminPanel;