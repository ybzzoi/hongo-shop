import { createSlice } from "@reduxjs/toolkit";

const viewProduct = createSlice({
    name:'최근 본상품',
    initialState: {
        최근본상품: [],
        isOn: false
    },
    reducers: { // 리듀서의 액션메서드들
        productAddAction(state, action){
            
            // 로컬스토레이지 저장
            localStorage.setItem('viewProduct', JSON.stringify(action.payload));
            // 스토어 저장
            state.최근본상품 = action.payload
            
        },
        productDelAction(state, action){
            state.최근본상품 = action.payload  // []
        },
        isOnAction(state, action){
            state.isOn = action.payload
        }
    }
})

export default viewProduct.reducer;   // 리듀서 내보내기 => index.js 사용한다.
export const {
    productAddAction, 
    productDelAction, 
    isOnAction
} = viewProduct.actions;  // 액션들 내보내기 => 자식컴폰넌트에서 사용한다.