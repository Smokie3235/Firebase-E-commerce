import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../Context/ThemeContext";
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
const ProductCard = (props) => {
    const{theme}=useContext(ThemeContext)
    const product=props.item;
    const removeData=useRemove("products")
    const handleDelete=async ()=>{
        await removeData(product.id)
    }
    return ( 
        <div className={(theme?"darkProduct":"")+" w-fit flex flex-col self-center text-center rounded-md p-2 bg-[#e9ecef] hover:bg-red-400 duration-200 ease-linear hover:shadow-[0px_0px_100px_-41px_#EF4444]"}>
        <Link to={"/details/"+product.id} className="flex-1">
            <img src={product.Image} className={`h-40 aspect-square rounded text-center ${theme? "bg-[#3b444b]":"bg-[#dee2e6]"}`}></img>
            <div className={` mt-1.5 h-8 rounded flex justify-between px-2 pt-1 ${theme? "bg-[#3b444b]":"bg-[#dee2e6]"}`}>
            <h2 className="text-sm">{product.Name}</h2>
            <h2 className="text-sm">NRS {product.Price}</h2>
            </div>
        </Link>
        </div>
     );
}
 
export default ProductCard;