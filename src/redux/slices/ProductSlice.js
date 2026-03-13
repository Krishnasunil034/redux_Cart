import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchData = createAsyncThunk("Products/fetchData", async () => {
  let ApiResponse = await axios.get("https://dummyjson.com/products");
  return ApiResponse.data;
});

export const fetchSingleData = createAsyncThunk("Products/fetchSingleData", async (id) => {
  let ApiResponse = await axios.get(`https://dummyjson.com/products/${id}`);
  return ApiResponse.data;
});

const ProductSlice = createSlice({
  name: "Products",
  initialState: {
    allProducts: [],
    singleProduct:{},
    loading: false,
    error: "",
  },
  extraReducers: (builder) => {
    builder.addCase(fetchData.pending, (state, apiResult) => {
      state.loading = true;
      state.allProducts = [],
       state.error = ""
    }),
      builder.addCase(fetchData.fulfilled, (state, apiResult) => {
        state.loading = false;
        state.allProducts = apiResult.payload.products;
        state.error = "";
      }),
      builder.addCase(fetchData.rejected, (state, apiResult) => {
        state.loading = false;
        state.allProducts = [];
        state.error = "something went wrong while calling api";
      }),
      builder.addCase(fetchSingleData.pending,(state,apiResult)=>{
        state.singleProduct={}
      }),
        builder.addCase(fetchSingleData.fulfilled,(state,apiResult)=>{
        state.singleProduct=apiResult.payload    
       }),

          builder.addCase(fetchSingleData.rejected,(state,apiResult)=>{
        state.singleProduct={}    
       })
      
}})
;

export default ProductSlice.reducer;
