import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchProducts, addProductThunk } from "./productThunks";

type ProductStatus = "idle" | "loading" | "succeeded" | "failed";

export interface Product {
  id: string;
  code?: string;
  name: string;
  category?: string;
  price: number;
  image: string;
  status: ProductStatus;
}

interface ProductState {
  products: Product[];
  status: ProductStatus;
}

const initialState: ProductState = {
  products: [],
  status: "idle",
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    removeProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      })

      // add
      .addCase(addProductThunk.fulfilled, (state, action) => {
        state.products.push(action.payload);
      });
  },
});

export const { removeProduct, setProducts } = productSlice.actions;
export default productSlice.reducer;
