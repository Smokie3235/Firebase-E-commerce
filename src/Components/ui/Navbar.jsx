import { useContext, useState } from "react";
import Menubox from "./Menubox";
import { ThemeContext } from "../../Context/ThemeContext";
import { UserContext } from "@/Context/UserContext";
import { Link, useNavigate } from "react-router";
import useLogout from "@/firebaseHooks/useLogout";
import useAuthState from "@/firebaseHooks/useAuthState";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { SearchContext } from "@/Context/SearchContext";
import { ShoppingCart,Search,KeyRound,LogOut } from 'lucide-react';
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Moon } from "lucide-react";
import { Sun } from "lucide-react";

const Navbar = () => {
    const [isActive,setIsActive]=useState(false);
    const {theme,setTheme}=useContext(ThemeContext);
    const getUser=useAuthState();
    const {user}=useContext(UserContext);
    const navigate=useNavigate();
    const logoutUser=useLogout();
    const {search,setSearch}=useContext(SearchContext)
    const [currentSearch,setCurrentSearch]=useState(null);
    const openMenu=()=>{
        setIsActive(!isActive);
    }
    const changeTheme=()=>{
        if (theme==="dark"){
            setTheme(null);
        }
        else{
            setTheme("dark")
        }
    }
    const handleLogin=()=>{
        if(user){
            logoutUser();
        }
        else{
            navigate("/login");
        }
    }
    const handleSearch=(e)=>{
        setSearch(currentSearch)
    }
    return ( 
        <>
            <nav className={`flex border-b border-red-500 px-8 py-5 justify-between ${theme&& "dark"}`}>
                <h1 className="text-lg font-bold text-red-500 hover:cursor-pointer" onClick={()=>{
                        navigate("/")
                }}>Shop Zero</h1>
                <div className="hori-menu flex gap-3 font-semibold">
                <a onClick={()=>{
                    changeTheme();
                }} className={`justify-center content-center text-red-500 border rounded px-2 ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear " }`}>{theme?<Sun />:<Moon/>}</a>
                <Popover>
      <PopoverTrigger asChild >
        <Button variant="outline" className={`text-red-500 border rounded px-2 ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear"}`}><Search size={28} strokeWidth={3}/></Button>
      </PopoverTrigger>
      <PopoverContent className={`w-80 ${theme?"dark":""}`}>
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium">Search Items</h4>
          </div>
          <form className="grid gap-2" onSubmit={(e)=>{
            e.preventDefault();
            handleSearch(e);
          }}>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="search">Item Name</Label>
              <Input
                id="search"
                placeholder="Item Name"
                className="col-span-2 h-8"
                onChange={(e)=>{setCurrentSearch(e.target.value)}}
              />
            <Button type="Submit">Search</Button>
            </div>
            </form>
        </div>
      </PopoverContent>
    </Popover>
                <Link to="/cart" className={`justify-center content-center text-red-500 border rounded px-2 ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear " }`}><ShoppingCart/></Link>
                <Link to="/myProducts" className={`text-red-500 border rounded px-2 ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear"}`}>My Products</Link>
                <a to="#" className={`text-red-500 border rounded px-2 justify-center content-center ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear"}`} onClick={()=>{handleLogin()}}>{user?<LogOut />:<KeyRound />}</a>
                <button className={`justify-center content-center text-red-500 border rounded px-2 menu ${theme? "dark dark-btn":"border-red-500 hover:text-white hover:bg-red-500 duration-100 ease-linear " }`} onClick={()=>{
                    changeTheme();
                }}>{theme?<Sun size={20}/>:<Moon size={20}/>}</button>
                <button className="menu font-semibold text-red-500" onClick={()=>{openMenu()}}>Menu</button>
                </div>
            </nav>
            {isActive&&<Menubox/>}
        </>
     );
}
 
export default Navbar;


