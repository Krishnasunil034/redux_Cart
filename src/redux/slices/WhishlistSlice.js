import { createSlice } from "@reduxjs/toolkit";

const WhishlistSlice = createSlice({
  name: "Whishlist",
  initialState: {
    whishlistData: [],
  },
  reducers: {
    addToWhishList: (state, argFromComp) => {
        //checking if product already exist in whishlist or not
      let existingProduct = state.whishlistData.find((eachData) => eachData.id===argFromComp.payload.id);
        //if product is not exist in whishlist then add to whishlist otherwise show alert
      if (!existingProduct) {
        state.whishlistData.push(argFromComp.payload);
      } else {
        alert("product already exist in whishlist");
      }
    },

    removeWhishList:(state,argFromComp)=>{
     let remainingProducts=state.whishlistData.filter((eachData)=>eachData.id!=argFromComp.payload)

      state.whishlistData=remainingProducts
      
    }
  },
});

export const {removeWhishList} = WhishlistSlice.actions
export const { addToWhishList } = WhishlistSlice.actions;
export default WhishlistSlice.reducer;
