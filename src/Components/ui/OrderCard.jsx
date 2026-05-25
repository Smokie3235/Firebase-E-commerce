import useFetchOrder from "@/firebaseHooks/useFetchOrder";
import useSpecificFetch from "@/firebaseHooks/useSpecificFetch";
import { useContext, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import { useEffect } from "react";
const OrderCard = (props) => {
    const orderId=props.OrderId;
    const {order,isPending: orderPending,product}=useFetchOrder(orderId)
    const {theme}=useContext(ThemeContext)
    return ( 
         <>
        {orderPending&&<p>Loading...</p>}
       {product&&<div className={` ${theme? "bg-[#3b444b]":"bg-[#dee2e6]"} mx-auto w-full flex justify-between px-3 py-1 border rounded-md lg:w-4/6`}>
        <img src={product.Image} className="my-auto h-14 aspect-square  rounded"></img>
        <div className="my-auto">
        <h1 className="mr-8 font-semibold">{product.Name}</h1>
        <p className="text-sm">NRS {product.Price}</p>
        <p className="text-sm">Status: {order.status}</p>
        </div>
        </div>}
       </>
     );
}
 
export default OrderCard;