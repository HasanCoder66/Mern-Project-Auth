import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const baseURL = `http://localhost:8500/api/auth`

// signup, login, forget-password

const signup = createAsyncThunk("auth/signup" , async (data, {rejectWithValue}) => {

    // console.log(data)
    try {
        const apiRes = await axios.post(`${baseURL}/signup`, data)
        return apiRes.data
        
    } catch (error) {
        return rejectWithValue(error.response.data.message || "signup failed")
    }
}) 


const verifyOtp = createAsyncThunk("auth/verifyOtp" , async (data, thunk) => {
    try {
        const apiRes = await axios.post(`${baseURL}/verify-otp`, data)
        return apiRes.data
        
    } catch (error) {
        return thunk.rejectWithValue(error.response.data.message || "email verification failed")
    }
})


const login = createAsyncThunk("auth/login" , async (data, thunk) => {
    try {
        const apiRes = await axios.post(`${baseURL}/login`, data)
        return apiRes.data
        
    } catch (error) {
        return thunk.rejectWithValue(error.response.data.message || "login failed")
    }
})



export {signup, verifyOtp, login}

// async action creator  

// signup/pending 
// signup/fulfilled 
// signup/rejected 
