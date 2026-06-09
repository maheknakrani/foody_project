
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addDoc, collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { USERS_ACTION, SLICE_NAME } from "../../Constant/ActionConstant";
import { addData, getData } from "../../helper/sliceHelper";
import { PROMISE_PHASE } from "../../Constant/CommonConstant";


export const usersGet = createAsyncThunk(USERS_ACTION.FETCH, async () => {
    const snapDocRef = await getDocs(collection(db, SLICE_NAME.USERS));
    return snapDocRef.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
});

export const userAdd = createAsyncThunk(USERS_ACTION.ADD, async (user) => {
    const payload = {
        ...user,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
        isDeleted: false,
        status: "Active"
    };

    const docRef = await addDoc(collection(db, SLICE_NAME.USERS), payload);
    return { id: docRef.id, ...payload };
});

export const userUpdate = createAsyncThunk(USERS_ACTION.UPDATE, async ({ user, id }) => {
    const docRef = doc(db, SLICE_NAME.USERS, id);

    const updatedData = {
        ...user,
        updatedAt: new Date().toLocaleString()
    };

    await updateDoc(docRef, updatedData);
    return { id, ...updatedData };
});

export const userDelete = createAsyncThunk(USERS_ACTION.DELETE, async (id) => {
    const docRef = doc(db, SLICE_NAME.USERS, id);

    const updatedData = {
        isDeleted: true,
        status: "Inactive",
        updatedAt: new Date().toLocaleString()
    };

    await updateDoc(docRef, updatedData);
    return { id, ...updatedData };
});

export const userRecover = createAsyncThunk(USERS_ACTION.RECOVER, async (id) => {
    const docRef = doc(db, SLICE_NAME.USERS, id);

    const updatedData = {
        isDeleted: false,
        status: "Active",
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


const userSlice = createSlice({
    name: SLICE_NAME.USERS,
    initialState: {
        list: [],
        loading: false,
        error: null,
        loginUser: null,     // ✅ ADD THIS
        isLoggedIn: false 
    },
    reducers: {
        setLoginUser: (state, action) => {
            state.loginUser = action.payload;
            state.isLoggedIn = true;
        },
        logoutUser: (state) => {
            state.loginUser = null;
            state.isLoggedIn = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(usersGet.fulfilled, getData)
            .addCase(userAdd.fulfilled, addData)
            .addCase(userUpdate.fulfilled, mergeUpdate)
            .addCase(userDelete.fulfilled, mergeUpdate)
            .addCase(userRecover.fulfilled, mergeUpdate)

            .addMatcher(
                (action) =>
                    action.type.startsWith(SLICE_NAME.USERS) &&
                    action.type.endsWith(PROMISE_PHASE.PENDING),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) =>
                    action.type.startsWith(SLICE_NAME.USERS) &&
                    action.type.endsWith(PROMISE_PHASE.REJECTED),
                (state, action) => {
                    state.loading = false;
                    state.error = action.error.message;
                }
            )
            .addMatcher(
                (action) =>
                    action.type.startsWith(SLICE_NAME.USERS) &&
                    action.type.endsWith(PROMISE_PHASE.FULFILLED),
                (state) => {
                    state.loading = false;
                }
            );
    }
});
export const { setLoginUser, logoutUser } = userSlice.actions;
export default userSlice;