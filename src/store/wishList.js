import { createSlice } from "@reduxjs/toolkit";

const wishList = createSlice({
    name:'찜 상품 목록',
    initialState: {
        찜상품: []
    },
    reducers: { // 리듀서의 액션메서드들
        wishListAddAction(state, action){ // 하위 컴포넌트에서 데이터 전송시 동작
            
            // 1. 액션.페일로드를 로컬스토레이지 저장 => 데이터 변경내용을 저장
            localStorage.setItem('wishList', JSON.stringify(action.payload) ) 

            // 2. state에 액션.페일로드 저장 => 데이터 변경내용을 저장
            state.찜상품= action.payload  // 데이터저장 액션 메서드

        },
        wishListDelAction(state, action){
            state.찜상품 = action.payload
        },
        wishListUpdAction(state, action){
            state.찜상품 = action.payload
        }      
    }
})

export default wishList.reducer;   // 리듀서 내보내기 => index.js 사용한다.
export const {wishListAddAction,wishListDelAction,wishListUpdAction} = wishList.actions;  // 액션들 내보내기 => 자식컴폰넌트에서 사용한다.