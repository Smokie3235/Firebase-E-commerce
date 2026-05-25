import { useEffect, useState } from "react";

const useAddPhoto = () => {
  const uploadPhoto = async (image) => {
    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", "r6kd92ob");
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dnzvmousw/image/upload",
        {
          method: "POST",
          body: formData,
        },
      );
      const data = await res.json();
    return data;
  };
  return uploadPhoto;
};

export default useAddPhoto;
