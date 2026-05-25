import { useEffect, useState } from "react";
import { db } from "../firebaseInit";

import { doc, onSnapshot } from "firebase/firestore";
const useSpecificFetch = (productId) => {
  const id = productId;
  const [product, setProduct] = useState(null);
  const [isPending, setIsPending] = useState(true);
  useEffect(() => {
    if(!id) return;
    const unsub = onSnapshot(
      
      doc(db, "products", id),
      (doc) => {
        const data={
            id:doc.id,
            ...doc.data(),
        };
        setProduct(data);
        setIsPending(false);
      },
    );
    return ()=> unsub();
  }, [productId]);

  return {product,isPending};
};

export default useSpecificFetch;
