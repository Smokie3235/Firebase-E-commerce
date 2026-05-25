import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/firebaseInit";

const useAddtoCart = () => {
  const [isPending, setIsPending] = useState(null);

  const addToCart = async (productId, userId) => {
    // Add a new document with a generated id.
    setIsPending(true);
    const docRef = await addDoc(collection(db, "cart"), {
      productId: productId,
      userId: userId,
    });
    setIsPending(false);
    return { isPending, docRef };
  };
  return addToCart;
};

export default useAddtoCart;
