import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/firebaseInit";
import { useNavigate } from "react-router";

const useAddProduct = () => {
  const [isPending, setIsPending] = useState(null);
  const navigate=useNavigate();

  const addProduct = async (name, details, price, imgUrl, uid) => {
    // Add a new document with a generated id.
    const docRef = await addDoc(collection(db, "products"), {
      Name: name,
      Details: details,
      Image: imgUrl,
      Price: price,
      User: uid,
    });
    navigate("/myProducts")
    return docRef;
  };
  return addProduct;
};

export default useAddProduct;
