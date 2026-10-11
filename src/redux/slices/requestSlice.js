
import { createSlice } from "@reduxjs/toolkit";
import { create } from "axios";

const requestSlice = createSlice({
    name:"requests",
    initialState : [],
    reducers:{
         addRequests : (state,action)=>
        {
            return action.payload;
        },
        removeRequest : (state,action)=>
        {
            
            const remainingReq = state.filter((req)=> 
                {
                    return (req?._id !== action.payload)
                }
            );
            return remainingReq;
            
        }
    }

});


export const {addRequests,removeRequest} = requestSlice.actions;

export default requestSlice.reducer;