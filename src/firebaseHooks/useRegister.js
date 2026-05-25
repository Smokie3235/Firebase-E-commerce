import { db } from "@/firebaseInit";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";

const useRegister = () => {
const auth = getAuth();
const navigate=useNavigate();
const[isPending,setIsPending]=useState(false);
const createAccount=(email,password)=>{
    setIsPending(true);
createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    setIsPending(false);
    navigate("/");
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
  });
}
    return {createAccount,isPending};
}
 
export default useRegister;