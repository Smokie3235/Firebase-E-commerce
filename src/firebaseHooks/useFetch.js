import { collection, doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebaseInit";

const useFetch = (collectionName) => {
  const [products, setProducts] = useState([]);
  const [isPending,setIsPending] =useState(true);
  const data = [];
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, collectionName),
      (querySnapshot) => {
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(data);
        setIsPending(false);
      },
    );
    return () => unsubscribe();
  }, []);
  return { products,isPending };
};

export default useFetch;
