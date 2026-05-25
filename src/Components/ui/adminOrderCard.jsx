import useFetchOrder from "@/firebaseHooks/useFetchOrder";
import { useContext, useId, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import usePatch from "@/firebaseHooks/usePatch";
import { Link } from "react-router";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import useRemove from "@/firebaseHooks/useRemove";
const AdminOrderCard = (props) => {
  const orderId = props.OrderId;
  const { order, isPending: orderPending, product } = useFetchOrder(orderId);
  const { theme } = useContext(ThemeContext);
  const pendingId=useId();
  const dispatchedId=useId();
  const deliveredId=useId();
  const removeData=useRemove("orders");
  const updateState=usePatch("orders");
  const handleSubmit= async (e)=>{
        const res=await updateState(order.id,e.target.status.value)
  }
  const handleDelete=(e)=>{
    const res=removeData(order.id)
  }
  return (
    <>
      {orderPending && <p>Loading...</p>}
      {product && (
        <div
          className={` ${theme ? "bg-[#3b444b]" : "bg-[#dee2e6]"} mx-auto w-full flex justify-between px-3 py-1 border rounded-md lg:w-4/6`}
        >
          <img
            src={product.Image}
            className="h-18 aspect-square  rounded my-auto"
          ></img>
          <div className="my-auto pl-2 flex flex-col">
            <div className="flex flex-col md:flex-row">
            <div className="flex flex-col h-full w-full">
            <h1 className="mr-8 font-semibold">{product.Name}</h1>
            <p className="text-sm">Ordered by: {order.name}</p>
            <p className="text-sm">Status: {order.status}</p>
            </div>
            <div className="flex flex-col">
            <Link to={`/orderdetails/${order.id}`} className={`px-2 md:ml-auto text-center mb-1 border rounded text-white ${theme?"bg-red-500":"bg-red-500"} hover:bg-white hover:text-red-500 ease-linear duration-150 font-semibold h-7`}>Details</Link>
            <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className={`my-auto rounded border-0 bg-red-500 text-white font-semibold hover:bg-white dark:hover:bg-white hover:text-red-500 dark:hover:text-red-500 hover:cursor-pointer h-7 dark:bg-red-500 dark:text-white`}>Delete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className={`${theme&&"dark"}`}>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this
            order from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={(e)=>{
            handleDelete();
          }}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
            </div>
            </div>
            <form className="flex flex-col gap-2 md:flex-row text-sm" onSubmit={(e)=>{
                e.preventDefault();
                handleSubmit(e);}}>
                <p className="my-auto font-bold">Set Order Status:</p>
                <div className="flex gap-1">
                <input type="radio" id={pendingId} name="status" className="hover:cursor-pointer " value="Pending"/>
                <label htmlFor={pendingId} className="my-auto">Pending</label>
                </div>
                <div className="flex gap-1">
                <input type="radio" id={dispatchedId} name="status" className="hover:cursor-pointer " value="Dispatched"/>
                <label htmlFor={dispatchedId} className="my-auto">Dispatched</label>
                </div>
                <div className="flex gap-1">
                <input type="radio" id={deliveredId} name="status" className="hover:cursor-pointer " value="Delivered"/>
                <label htmlFor={deliveredId} className="my-auto">Delivered</label>
                </div>
                <button type="submit" className={`px-2 border w-full md:w-18 rounded text-white ${theme?"bg-red-500":"bg-red-500"} hover:bg-white hover:text-red-500 ease-linear duration-150 font-semibold h-7 mt-1 ml-auto`}>Set</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminOrderCard;
