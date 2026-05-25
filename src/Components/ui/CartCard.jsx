import { ThemeContext } from "@/Context/ThemeContext";
import { UserContext } from "@/Context/UserContext";
import useAuthState from "@/firebaseHooks/useAuthState";
import useSpecificFetch from "@/firebaseHooks/useSpecificFetch";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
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

const CartCard = (props) => {
  const cart = props.cart;
  const productId = cart.productId;
  const { product, isPending } = useSpecificFetch(productId);
  const { theme } = useContext(ThemeContext);
  const removeData = useRemove("cart");
  useEffect(() => {
    console.log(product);
  }, [product, isPending]);
  const handleDelete = async () => {
    const res = await removeData(cart.id);
  };
  return (
    <>
      {isPending && <p>Loading...</p>}
      {product && (
        <div
          className={` ${theme ? "bg-[#3b444b]" : "bg-[#dee2e6]"} mx-auto w-full flex justify-between px-3 py-1 border rounded-md lg:w-4/6`}
        >
          <img
            src={product.Image}
            className="h-14 aspect-square  rounded"
          ></img>
          <div className="flex gap-2">
            <div className="my-auto">
              <h1 className="mr-8 font-semibold">{product.Name}</h1>
              <p className="text-sm">NRS {product.Price}</p>
            </div>
            <div className="my-auto rounded w-9 text-center">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    className={`my-auto bg-red-500  text-white h-full text-2xl font-bold`}
                  >
                    X
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className={`${theme && "dark"}`}>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete this item from
                      your cart.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={(e) => {
                        handleDelete();
                      }}
                    >
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CartCard;
