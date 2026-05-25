import { useContext,useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ThemeContext } from "../../Context/ThemeContext";
import useSpecificFetch from "../../firebaseHooks/useSpecificFetch";
import { UserContext } from "@/Context/UserContext";
import useAuthState from "@/firebaseHooks/useAuthState";
import useAddtoCart from "@/firebaseHooks/useAddToCart";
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


const Details = () => {
  const { id } = useParams();
  const { theme } = useContext(ThemeContext);
  const { product, isPending } = useSpecificFetch(id);
  const {user}=useContext(UserContext);
  const navigate=useNavigate();
  const authLoading=useAuthState();
  const addToCart=useAddtoCart();
  const [name,setName]=useState([])
    const [address,setAddress]=useState([])
    const [number,setNumber]=useState([])
    const placeOrder=usePlaceOrder();
  const handleCart=(id)=>{
      if(user&&!authLoading){
        // console.log(id,user.uid);
          addToCart(id,user.uid)
      }
      else if (!user&& !authLoading) {
        navigate("/login")
      }
  }
    const handleOrder= ()=>{
           placeOrder(product.id,user.uid,name,address,number)   
           navigate(0);       
        }
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold ml-10 md:ml-18 lg:ml-32">
        Product Details
      </h1>
      <div
        className={
          (theme ? "darkContainer" : "") +
          " h-full md:h-4/5 w-10/12 flex flex-col gap-3 mx-auto rounded-md py-6 px-8 overflow-y-auto bg-[#ced4da]"
        }
      >
        {isPending&&<p>Loading...</p>}
        {product && (
          <>
            <h1 className="text-xl font-bold mb-4">{product.Name}</h1>
            <img src={product.Image} className=" rounded h-1/3 aspect-square mx-auto">
            </img>
            <div className={`${theme?"bg-[#353839]":"bg-[#e9ecef]"} w-full p-4 rounded-md mt-8`}>
            <h2 className="font-semibold">Product Details</h2>
            <p className={(theme ? "bg-[#353839]" : "") + " p-4 rounded-md"}>
              {product.Details}
            </p>
            <h2 className="font-semibold">Price - NRS {product.Price}</h2>
            </div>
            <div className="flex ml-auto gap-4">
              <button className={`border rounded px-2 py-1 ${theme? "dark dark-btn":"hover:text-white hover:bg-red-500 hover:border-red-500 duration-100 ease-linear"}`} onClick={()=>{
                handleCart(product.id);
              }}>Add To Cart</button>
              <Dialog>
      <form className={`ml-auto`}>
        <DialogTrigger asChild>
          <Button className={`text-red-500 rounded px-3 border-none ${theme? "dark dark-btn":"border-red-500 bg-white hover:text-white hover:bg-red-500 duration-100 ease-linear"}`}>Buy Now</Button>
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
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Details;
