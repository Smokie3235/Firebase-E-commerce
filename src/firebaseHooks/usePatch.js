import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/firebaseInit";
const usePatch  = (collectionName) => {
    const changeStatus=async (id,data)=>{


const ref = doc(db, collectionName , id);

// Set the "capital" field of the city 'DC'
const res=await updateDoc(ref, {
  status:data,
});
return res;
    }
    return changeStatus;
}
 
export default usePatch ;