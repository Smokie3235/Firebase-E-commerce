import { useContext } from "react";
import { ThemeContext } from "../../Context/ThemeContext";
import { UserContext } from "@/Context/UserContext";
import useAuthState from "@/firebaseHooks/useAuthState";
import useLogout from "@/firebaseHooks/useLogout";
import { Link, useNavigate } from "react-router";

const Menubox = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const logoutUser = useLogout();
  const getUser = useAuthState();
  const { user } = useContext(UserContext);
  const handleLogin = () => {
    if (user) {
      logoutUser();
    } else {
      navigate("/login");
    }
  };
  return (
    <div
      className={
        (theme && "darkMenu") +
        " Menubox flex flex-col gap-3 absolute right-0 border-l border-t border-b border-slate-300 top-18 w-38 text-right py-2 px-4 bg-[#e9ecef] text-red-500 text-lg rounded-bl-lg"
      }
    >
      <Link
        to="/cart"
        className={`${theme ? "border-white" : "border-red-500"} border-b`}
      >
        Cart
      </Link>
      <Link
        to="/myProducts"
        className={`${theme ? "border-white" : "border-red-500"} border-b`}
      >
        My Products
      </Link>
      <a
        href="#"
        className={`${theme ? "border-white" : "border-red-500"} border-b`}
        onClick={() => {
          handleLogin();
        }}
      >
        {user ? "Logout" : "Login"}
      </a>
    </div>
  );
};

export default Menubox;
