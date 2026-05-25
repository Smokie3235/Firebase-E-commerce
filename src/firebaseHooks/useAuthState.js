import { UserContext } from "@/Context/UserContext";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useContext, useEffect, useState } from "react";
const useAuthState = () => {
  const auth = getAuth();
  const { user, setUser } = useContext(UserContext);
  const [authLoading,setAuthLoading]=useState(true);
    useEffect(() => {
      const unsub = onAuthStateChanged(auth, (user) => {
        if (user) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/auth.user
          const uid = user.uid;
          setUser(user);
          setAuthLoading(false);
          // ...
        } else {
          // User is signed out
          // ...
          setUser(null);
          setAuthLoading(false);
        }
      });
      return () => unsub();
    },[]);
  return authLoading;
};

export default useAuthState;
