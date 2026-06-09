// import { configureStore } from "@reduxjs/toolkit";

// // IMPORT YOUR SLICES
// import productReducer from "./Slice/ProductSlicer";
// import userReducer from "./Slice/userSlice";

// // CREATE STORE
// const store = configureStore({
//   reducer: {
//     products: productReducer, 
//     users: userReducer        
//   },
// });

// export default store;

import { configureStore } from "@reduxjs/toolkit";
import { configure } from "@testing-library/dom";
import { SLICE_NAME } from "../Constant/ActionConstant";
import productReducer from "./Slice/ProductSlicer";
import userSlice from "./Slice/userSlice";

const store = configureStore({
    reducer :{
      // products: productReducer, 
      [SLICE_NAME.PRODUCTS] : productReducer,
        [SLICE_NAME.USERS]:userSlice.reducer
    }
});

export default store;