const uploadPhoto=useAddPhoto();
    const handleSubmit=async (e)=>{
        
        const file=e.target[0].files[0];
        if(file){
        const url= await uploadPhoto(file);
        console.log(url.secure_url);
        }
        else{
            console.log("selection error")
        }
    }

return(
    <>
    <form onSubmit={(e)=>{
        e.preventDefault();
        handleSubmit(e);
    }}>
        <input type="file"/>
        <button type="submit">Submit</button>
    </form>
    </>
)