    import { doc, deleteDoc } from "firebase/firestore";
    import { db } from "@/firebaseInit";


const useRemove = (collectionName) => {

    const deleteData=async (id)=>{
 const res=await deleteDoc(doc(db, collectionName, id));
    return res;}
    return deleteData;
}
 
export default useRemove;