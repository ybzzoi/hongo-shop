import { createSlice } from "@reduxjs/toolkit";

const signIn = createSlice({
    name:'로그인',
    initialState: {
        아이디:'',
        이름:'',
        자동로그인: false,
        admin: false
    },
    reducers: {
        signInAction(state, action){ // 로그인
            // console.log('로그인 리듀서 페일로드 확인 ', action.payload )

            state.아이디 = action.payload.아이디 
            state.이름 = action.payload.이름
            state.자동로그인 = action.payload.자동로그인
            state.admin = Number(action.payload.admin)===1 ? true : false

            // console.log('관리자 / 일반회원 구분  ', Number(action.payload.admin)===1 ? true : false )
            // console.log('관리자 / 아이디 구분  ', state.아이디 )
            // console.log('관리자 / 이름 구분  ', state.이름 )
            // console.log('관리자 / 자동로그인 구분  ', state.자동로그인 )
            // console.log('관리자 / admin 구분  ', state.admin )

            // 자동로그인 true 이면 아니면 세션에 저장
            // 팀별로 작업시 
            // 로그인을 시간제한 사용할 시는 쿠키 사용
            if(action.payload.자동로그인){
                localStorage.setItem('hongo_sign_in', JSON.stringify(action.payload) )
            }
            else{
                sessionStorage.setItem('hongo_sign_in', JSON.stringify(action.payload) )
            }
        },
        logOutAction(state, action){ 
            // 로그아웃 저장소 모두 삭제 필수
            // 로컬스토레이지 삭제
            // 세션스토레이지 삭제
            // 쿠키 remove 쿠키
            localStorage.removeItem('hongo_sign_in');
            sessionStorage.removeItem('hongo_sign_in');
            state.아이디 = '';
            state.이름 = '';
            state.자동로그인 = false;
            state.admin = false;
        }  
    }
})

export default signIn.reducer;
export const {signInAction, logOutAction} = signIn.actions;