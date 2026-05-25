import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/firebaseInit";
import { useNavigate } from "react-router";

const usePlaceOrder = () => {
  const [isPending, setIsPending] = useState(null);

  const placeOrder = async (productId, userId,name,address,phone) => {
    // Add a new document with a generated id.
    setIsPending(true);
    const docRef = await addDoc(collection(db, "orders"), {
      productId: productId,
      userId: userId,
      name: name,
      address: address,
      phone: phone,
      status:"Pending"
      
    });
    setIsPending(false);
    return { isPending, docRef };
  };
  return placeOrder;
};

export default usePlaceOrder;
