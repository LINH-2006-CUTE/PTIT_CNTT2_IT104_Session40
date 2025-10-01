import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const addProductThunk = createAsyncThunk(
  "product/addProduct",
  async (product: { name: string; price: number; status: string; imageFile: File }) => {
    const formData = new FormData();
    formData.append("file", product.imageFile);
    formData.append("upload_preset", "upload");

    const resUpload = await axios.post(
      "https://api.cloudinary.com/v1_1/db0fs129j/image/upload",
      formData
    );
    const imageUrl = resUpload.data.secure_url;
    const newProduct = {
      id: Date.now().toString(),
      name: product.name,
      price: product.price,
      status: product.status,
      image: imageUrl, 
    };

    const res = await axios.post("http://localhost:3000/products", newProduct);
    return res.data;
  }
);
