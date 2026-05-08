import { createSlice } from "@reduxjs/toolkit";
import { login, signup, verifyOtp } from "./authThunk.js"
const initialState = {
    loading: false,
    error: null,
    message: null,
    currentUser: null,
    token : null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state, action) => {
            state.token = null
        }
    },

 extraReducers : (builder) => {
    
    builder

    // signup 
    .addCase(signup.pending, (state, action) => {
        state.loading = true

        console.log("pending signup -->", state.pending)
    })
    .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null

        state.message = action.payload.message;

    })
    .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
    })



    // verify otp
.addCase(verifyOtp.pending, (state, action) => {
        state.loading = true
    })
    .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null

        state.message = action.payload.message;

    })
    .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
    })



        // login
.addCase(login.pending, (state, action) => {
        state.loading = true
    })
    .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null

        state.message = action.payload.message;
        state.token = action.payload.token
        state.currentUser = action.payload.data

    })
    .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
    })


 }




})


export const { logout } = authSlice.actions

export default authSlice.reducer