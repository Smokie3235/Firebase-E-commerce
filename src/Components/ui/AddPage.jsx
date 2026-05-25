import { UserContext } from "@/Context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "@/Context/ThemeContext";
import useAddProduct from "@/firebaseHooks/useAddProduct";
import useAddPhoto from "@/firebaseHooks/useAddPhoto";
import { useNavigate } from "react-router";
import useAuthState from "@/firebaseHooks/useAuthState";
const AddPage = () => {
    const {theme}=useContext(ThemeContext)
    const {user}=useContext(UserContext)
    const navigate=useNavigate();
    const [title,setTitle]=useState([])
    const [details,setDetails]=useState([])
    const [price,setPrice]=useState([])
    const [img,setImg]=useState(null)
    const uploadPhoto=useAddPhoto();
    const addProduct=useAddProduct();
    const authLoading=useAuthState();
    const handleSubmit= async (e)=>{
        const file=img;
        if(file){
        const url= await uploadPhoto(file);
            const docRef= await addProduct(title,details,price,url.secure_url,user.uid);
            console.log(docRef);
        }
        else{
            console.log("Upload error")
        }  
    }
    useEffect(()=>{
      if(!authLoading&&!user){
        navigate("/login")
      }
    },[user,authLoading])
  return (
    <div className={`h-full md:h-4/5 w-10/12 flex flex-col gap-4 mx-auto rounded-xl p-4 overflow-y-auto scrollbar-none bg-[#ced4da] ${theme && "darkContainer"} content-center `}>
       <h1 className={`text-xl font-extrabold mb-1 ${theme?"text-red-600":"text-red-600"} lg:text-2xl lg:ml-4 lg:mt-2`}>Add a New Product</h1>
      <form className={`flex flex-col rounded-md p-6 mx-auto w-fit ${theme?"bg-[#353839]":"bg-[#e9ecef]"}`} 
        onSubmit={(e)=>{
        e.preventDefault();
        handleSubmit(e);
      }}>
        <label>Name of Product</label>
        <input type="text" className={`border rounded p-1 ${theme?"":"border-slate-300"}`} value={title} onChange={(e)=>{setTitle(e.target.value)}} />
        <label>Product Details</label>
        <textarea rows="6" className={`border rounded p-1 ${theme?"":"border-slate-300"}`} value={details} onChange={(e)=>{setDetails(e.target.value)}}></textarea>
        <p>Image of Product</p>
        <label className={`flex flex-col border rounded p-1 content-center justify-center hover:cursor-pointer ${theme?"":"border-slate-300"}`}>
          {!img&& <p className="mx-auto">Click to Upload</p>}
            <input type="file" className={`hidden mx-auto`} onChange={(e)=>{setImg(e.target.files[0])}}/>
          {img&&<>
          <p className="mx-auto">Slected:{img.name}</p>
          <p className="mx-auto text-sm mt-2">Click Here to Select Again</p>
          </>
          }
        </label>       
        <label>Price</label>
        <input type="number" className={`border rounded p-1 ${theme?"":"border-slate-300"}`} values={price} onChange={(e)=>{setPrice(e.target.value)}}/>
        <button type="submit" className={`${theme?"bg-slate-200 text-black":"bg-white"} mt-3 py-1 rounded-md border hover:bg-red-500 hover:text-white duration-200 ease-linear`} >Submit</button>
      </form>
    </div>
  )
}
export default AddPage;