import { UserContext } from "@/Context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import { useNavigate } from "react-router";
import useAuthState from "@/firebaseHooks/useAuthState";
import useFetch from "@/firebaseHooks/useFetch";
import CartCard from "./CartCard";
import { Link } from "react-router";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import usePlaceOrder from "@/firebaseHooks/usePlaceOrder";
import useRemove from "@/firebaseHooks/useRemove";

const Cart = () => {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const authLoading = useAuthState();
  const { products:carts, isPending } = useFetch("cart");
  const removeData=useRemove("cart");
  const [myCart,setMyCart]=useState(null);
  const [name,setName]=useState([])
  const [address,setAddress]=useState([])
  const [number,setNumber]=useState([])
  const placeOrder=usePlaceOrder();
  useEffect(()=>{
    if(!user&&!authLoading){
        navigate("/login")
    }
  },[user,authLoading])
  useEffect(()=>{
    if(carts){
    setMyCart(carts.filter((cart)=>{return cart.userId==user.uid}))}
  },[carts,isPending,authLoading])
  const handleOrder= ()=>{
    if(myCart){ 
           myCart.map((cartProduct) => (
           placeOrder(cartProduct.productId,user.uid,name,address,number)
        ))

          myCart.map((cartProduct) => (
           removeData(cartProduct.id)))
        }
        navigate(0)
      };
        
  return (
    <div
      className={`h-full md:h-4/5 w-10/12 flex flex-col gap-3 mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none bg-[#ced4da] ${theme && "darkContainer"}`}
    >
      <div className="flex w-full">
           <h1 className={`text-xl font-extrabold mb-1 ${theme?"text-red-600":"text-red-600"} lg:text-2xl lg:ml-4 lg:mt-2`}>My Cart</h1>
           <Link to="/orders" className={`ml-auto mr-1 text-center mt-0.5 max-h-9 py-1 px-2 rounded hover:bg-red-500 dark:hover:bg-red-500 hover:text-white duration-200 ease-linear font-semibold ${theme?"bg-[#3b444b]":"bg-white"}`}>My Orders</Link>
           </div>
      {isPending && <p>Loading...</p>}
      {myCart &&
        myCart.map((cartProduct) => (
          <CartCard key={cartProduct.id} cart={cartProduct} />
        ))} 
      {myCart&&
      <Dialog>
      <form className={`ml-auto`}>
        <DialogTrigger asChild>
          <Button className={`ml-auto mr-1 py-1 px-3 font-medium rounded text-white ${theme?"bg-red-500":"bg-red-500"} hover:bg-white hover:text-red-500 duration-150 ease-linear`}>Checkout</Button>
        </DialogTrigger>
        <DialogContent className={`sm:max-w-sm ${theme&&"dark"}`}>
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
            <DialogDescription>
              Provide the delivery details here. Click place order when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="address-1">Name</Label>
              <Input id="name-1" name="name" placeholder="Pedro Duarte" onChange={(e)=>setName(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="Address-1">Address</Label>
              <Input id="Address-1" name="Address" placeholder="Queen Street" onChange={(e)=>setAddress(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="Contact Number-1">Contact Number</Label>
              <Input id="Contact Number-1" type="text" name="Contact Number" placeholder="+97791080*****" onChange={(e)=>setNumber(e.target.value)}/>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={()=>{
              handleOrder();
            }}>Place Order</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
      }
    </div>
  );
}
export default Cart;



