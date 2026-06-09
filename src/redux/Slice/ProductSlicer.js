    // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
    // import axios from "axios";
    // import { PRODUCT_API } from "../../Constant/ApiConstant";

    // // ✅ GET
    // export const productsGet = createAsyncThunk(
    //   "products/get",
    //   async () => {
    //     const res = await axios.get(PRODUCT_API);
    //     return res.data;
    //   }
    // );

    // // ✅ ADD
    // export const productAdd = createAsyncThunk(
    //   "products/add",
    //   async (product) => {
    //     const res = await axios.post(PRODUCT_API, {
    //       ...product,
    //       createdAt: new Date().toLocaleString(),
    //       updatedAt: new Date().toLocaleString(),
    //       isDeleted: false,
    //       isVisible: false,
    //     });
    //     return res.data;
    //   }
    // );

    // // ✅ UPDATE
    // export const productUpdate = createAsyncThunk(
    //   "products/update",
    //   async ({ product, id }) => {
    //     const res = await axios.put(`${PRODUCT_API}/${id}`, {
    //       ...product,
    //       updatedAt: new Date().toLocaleString(),
    //     });
    //     return res.data;
    //   }
    // );

    // // ✅ DELETE
    // export const productDelete = createAsyncThunk(
    //   "products/delete",
    //   async (id) => {
    //     const res = await axios.patch(`${PRODUCT_API}/${id}`, {
    //       isDeleted: true,
    //       isVisible: false,
    //       updatedAt: new Date().toLocaleString(),
    //     });
    //     return res.data;
    //   }
    // );

    // // ✅ RECOVER
    // export const productRecover = createAsyncThunk(
    //   "products/recover",
    //   async (id) => {
    //     const res = await axios.patch(`${PRODUCT_API}/${id}`, {
    //       isDeleted: false,
    //       updatedAt: new Date().toLocaleString(),
    //     });
    //     return res.data;
    //   }
    // );

    // // ✅ HIDE
    // export const productHide = createAsyncThunk(
    //   "products/hide",
    //   async (id) => {
    //     const res = await axios.patch(`${PRODUCT_API}/${id}`, {
    //       isVisible: false,
    //       updatedAt: new Date().toLocaleString(),
    //     });
    //     return res.data;
    //   }
    // );

    // // ✅ SHOW
    // export const productShow = createAsyncThunk(
    //   "products/show",
    //   async (id) => {
    //     const res = await axios.patch(`${PRODUCT_API}/${id}`, {
    //       isVisible: true,
    //       updatedAt: new Date().toLocaleString(),
    //     });
    //     return res.data;
    //   }
    // );

    // // 🔥 SLICE
    // const productSlice = createSlice({
    //   name: "products",
    //   initialState: {
    //     list: [],
    //     loading: false,
    //     error: null,
    //   },
    //   reducers: {},

    //   extraReducers: (builder) => {
    //     builder

    //       // GET
    //       .addCase(productsGet.pending, (state) => {
    //         state.loading = true;
    //       })
    //       .addCase(productsGet.fulfilled, (state, action) => {
    //         state.loading = false;
    //         state.list = action.payload;
    //       })
    //       .addCase(productsGet.rejected, (state, action) => {
    //         state.loading = false;
    //         state.error = action.error.message;
    //       })

    //       // ADD
    //       .addCase(productAdd.fulfilled, (state, action) => {
    //         state.list.push(action.payload);
    //       })

    //       // COMMON UPDATE
    //       .addCase(productUpdate.fulfilled, updateItem)
    //       .addCase(productDelete.fulfilled, updateItem)
    //       .addCase(productRecover.fulfilled, updateItem)
    //       .addCase(productHide.fulfilled, updateItem)
    //       .addCase(productShow.fulfilled, updateItem)
    //   },
    // });

    // // 🔁 COMMON FUNCTION
    // function updateItem(state, action) {
    //   state.list = state.list.map((item) =>
    //     item.id === action.payload.id ? action.payload : item
    //   );
    // }

    // export default productSlice.reducer;

    import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
    import { addDoc, collection, doc, getDocs, updateDoc } from "firebase/firestore";
    import { db } from "../../firebase";
    import { PRODUCTS_ACTION, SLICE_NAME } from "../../Constant/ActionConstant";
    import { PROMISE_PHASE } from "../../Constant/CommonConstant";
    import { addData, getData } from "../../helper/sliceHelper";

    export const productsGet = createAsyncThunk(PRODUCTS_ACTION.FETCH, async () => {
        const snapDocRef = await getDocs(collection(db, SLICE_NAME.PRODUCTS));
        return snapDocRef.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    });

    export const productAdd = createAsyncThunk(PRODUCTS_ACTION.ADD, async (product) => {
        const payload = {
            ...product,
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString(),
            isDeleted: false,
            isVisible: false
        };
        const docRef = await addDoc(collection(db, SLICE_NAME.PRODUCTS), payload);
        return { id: docRef.id, ...payload };
    });

    export const productUpdate = createAsyncThunk(PRODUCTS_ACTION.UPDATE, async ({ product, id }) => {
        const docRef = doc(db, SLICE_NAME.PRODUCTS, id);
        const updatedData = {
            ...product,
            updatedAt: new Date().toLocaleString()
        };
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    });

    export const productDelete = createAsyncThunk(PRODUCTS_ACTION.DELETE, async (id) => {
        const docRef = doc(db, SLICE_NAME.PRODUCTS, id);
        const updatedData = {
            isDeleted: true,
            isVisible: false,
            updatedAt: new Date().toLocaleString()
        };
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    });

    export const productRecover = createAsyncThunk(PRODUCTS_ACTION.RECOVER, async (id) => {
        const docRef = doc(db, SLICE_NAME.PRODUCTS, id);
        const updatedData = {
            isDeleted: false,
            updatedAt: new Date().toLocaleString()
        };
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    });

    export const productHide = createAsyncThunk(PRODUCTS_ACTION.HIDE, async (id) => {
        const docRef = doc(db, SLICE_NAME.PRODUCTS, id);
        const updatedData = {
            isVisible: false,
            updatedAt: new Date().toLocaleString()
        };
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    });

    export const productShow = createAsyncThunk(PRODUCTS_ACTION.SHOW, async (id) => {
        const docRef = doc(db, SLICE_NAME.PRODUCTS, id);
        const updatedData = {
            isVisible: true,
            updatedAt: new Date().toLocaleString()
        };
        await updateDoc(docRef, updatedData);
        return { id, ...updatedData };
    });

    const mergeUpdate = (state, action) => {
        const index = state.list.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
            state.list[index] = {
                ...state.list[index],
                ...action.payload
            };
        }
    };

    const productSlice = createSlice({
        name: SLICE_NAME.PRODUCTS,
        initialState: {
            list: [],
            loading: false,
            error: null
        },
        reducers: {},
        extraReducers: (builder) => {
            builder
                .addCase(productsGet.fulfilled, getData)
                .addCase(productAdd.fulfilled, addData)
                .addCase(productUpdate.fulfilled, mergeUpdate)
                .addCase(productDelete.fulfilled, mergeUpdate)
                .addCase(productRecover.fulfilled, mergeUpdate)
                .addCase(productHide.fulfilled, mergeUpdate)
                .addCase(productShow.fulfilled, mergeUpdate)
                .addMatcher(
                    (action) =>
                        action.type.startsWith(SLICE_NAME.PRODUCTS) &&
                        action.type.endsWith(PROMISE_PHASE.PENDING),
                    (state) => {
                        state.loading = true;
                        state.error = null;
                    }
                )
                .addMatcher(
                    (action) =>
                        action.type.startsWith(SLICE_NAME.PRODUCTS) &&
                        action.type.endsWith(PROMISE_PHASE.REJECTED),
                    (state, action) => {
                        state.loading = false;
                        state.error = action.error.message;
                    }
                )
                .addMatcher(
                    (action) =>
                        action.type.startsWith(SLICE_NAME.PRODUCTS) &&
                        action.type.endsWith(PROMISE_PHASE.FULFILLED),
                    (state) => {
                        state.loading = false;
                    }
                );
        }
    });

    export default productSlice.reducer;