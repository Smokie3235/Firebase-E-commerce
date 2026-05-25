import { useEffect, useState } from "react";
import { db } from "../firebaseInit";

import { doc, onSnapshot } from "firebase/firestore";
import useSpecificFetch from "./useSpecificFetch";
const useFetchOrder = (orderId) => {
  const id = orderId;
  const [order, setOrder] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [product,setProduct]=useState(null);
  useEffect(() => {
    if(!id) return;
    const unsub = onSnapshot(
      doc(db, "orders", id),
      (doc) => {
        const data={
            id:doc.id,
            ...doc.data(),
        };
        setOrder(data);
        setIsPending(false);
      },
    );
    return ()=> unsub();
  }, [orderId]);
  const {product:orderProduct,isPending:productPending}=useSpecificFetch(order?.productId)
  useEffect(()=>{
    if(orderProduct){
        setProduct(orderProduct);}
  },[orderProduct])

  return {order,isPending,product};
};

export default useFetchOrder;
