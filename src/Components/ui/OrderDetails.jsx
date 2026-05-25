import { useParams } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import useFetchOrder from "@/firebaseHooks/useFetchOrder";
import { UserContext } from "@/Context/UserContext";
import useAuthState from "@/firebaseHooks/useAuthState";
import { useEffect } from "react";

const OrderDetails = (props) => {
    const {id}=useParams();
    const orderId=id;

    const {order,isPending: orderPending,product}=useFetchOrder(orderId)
    const {theme}=useContext(ThemeContext)
    const {user}=useContext(UserContext)
    const authLoading=useAuthState();
      useEffect(()=>{
        if(!user&&!authLoading){
            navigate("/login")
        }
      },[user,authLoading])


    return (
            <>
      <h1 className="mb-4 text-2xl font-bold ml-10 md:ml-18 lg:ml-32">
        Order Details
      </h1>
      <div
        className={
          (theme ? "darkContainer" : "") +
          " h-full md:h-4/5 w-10/12 flex flex-col gap-3 mx-auto rounded-md py-6 px-8 overflow-y-auto bg-[#ced4da]"
        }
      >
        {orderPending&&<p>Loading...</p>}
        {product && (
          <div className="h-full overflow-y-auto scrollbar-none ">
            <h1 className="text-xl font-bold mb-4">{product.Name}</h1>
            <img src={product.Image} className=" rounded h-1/3 aspect-square mx-auto">
            </img>
            <div className={`${theme?"bg-[#353839]":"bg-[#e9ecef]"} w-full p-4 rounded-md mt-8`}>
            <h2 className="font-semibold">Product Details</h2>
            <p className={(theme ? "bg-[#353839]" : "") + " p-4 rounded-md"}>
              {product.Details}
            </p>
            <h2 className="font-semibold mb-1 w-full text-left pb-2 border-b-2">Price - NRS {product.Price}</h2>
            <h1 className="font-semibold mt-2 w-full text-left text-xl">Delivery Details</h1>
            <p className="font-semibold text-lg">Order Number: <h1 className="font-normal break-all">{order.id}</h1></p>
            <p className="font-semibold text-lg">Order Status: <h1 className="text-red-500 font-semibold">{order.status}</h1></p>
            <p className="font-semibold text-lg">Recipient's Name: <h1 className="font-normal">{order.name}</h1></p>
            <p className="font-semibold text-lg">Recipient's Address: <h1 className="font-normal">{order.address}</h1></p>
            <p className="font-semibold text-lg">Recipient's Contact Number: <h1 className="font-normal">{order.phone}</h1></p>
            
            </div>
            
          </div>
        )}
      </div>
    </>
    );
}
 
export default OrderDetails;