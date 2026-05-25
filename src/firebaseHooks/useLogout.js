import { UserContext } from "@/Context/UserContext";
import { getAuth, signOut } from "firebase/auth";
import { useContext } from "react";

const useLogout = () => {
    const auth = getAuth();
  const logoutUser = () => {
    signOut(auth)
      .then(() => {
        console.log("logged out")
      })
      .catch((error) => {
        console.log(error)
      });
  };
  return logoutUser;
};

export default useLogout;
