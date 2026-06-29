import { createSlice } from "@reduxjs/toolkit";

const signupUpdate = createSlice({
    name:'회원정보수정',
    initialState: {
        회원정보:{}
    },
    reducers: {
        signupUpdateAction(state, action){
            state.회원정보 = action.payload           
            sessionStorage.setItem('signupUpdate', JSON.stringify(action.payload) )         
        }
    }
})

export default signupUpdate.reducer;
export const {signupUpdateAction} = signupUpdate.actions;