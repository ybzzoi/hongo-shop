import { createSlice } from "@reduxjs/toolkit";

const mainModal = createSlice({
    name:'메인 모달',
    initialState: {
        imgSrc: '',
        isOpen: false
    },
    reducers: {
        mainModalAction(state, action){
            state.imgSrc = action.payload.imgSrc 
            state.isOpen = action.payload.isOpen
        }  
    }
})

export default mainModal.reducer;
export const {mainModalAction} = mainModal.actions;