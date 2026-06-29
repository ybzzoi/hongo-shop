import React from "react";
import './scss/Sub11SignInForm.scss';
import axios from "axios";
import { useDispatch } from "react-redux";
import { signInAction } from "../../../../store/signIn";
import { useNavigate } from "react-router-dom";
import { confirmModalAction } from "../../../../store/confirmModal";
import useCustomA from "../../custom/useCustomA";

export default function Sub11SignInForm(){

    const {onClickA} = useCustomA();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // 1. 상태변수 선언
    const [state, setState] = React.useState({
        아이디:'',
        비밀번호:'',
        자동로그인: false  // false 세션저장소 로그인 / true 로컬스토레이지 로그인
    });


    // 자동 로그인 체크이벤트 구현
    const onChangeRememberMe=(e)=>{
        setState({
            ...state,
            자동로그인: e.target.checked ? true : false
        })
    }



    // 2. 아이디 입력 이벤트
    const onChangeUserId=(e)=>{
        setState({
            ...state,
            아이디: e.target.value
        })
    }

    // 3. 비밀번호 입력 이벤트
    const onChangeUserPw=(e)=>{
        setState({
            ...state,
            비밀번호: e.target.value
        })
    }

    // 4. 리멤버 체크박스(로그인 정보를 보관 유지)
    


    // 5. 온 서브밋 전송
    const onSubmitLoginForm=(e)=>{
        e.preventDefault();
        
        // 유효성검사 아이디, 비밀번호 공백이 아니면 전송 불가
        if(state.아이디===''){
            const obj = {
                메시지: '아이디를 입력 하세요.',
                isOpen: true,
                isYesNo: false                        
            }
            dispatch(confirmModalAction(obj));  
            return;
        }        

        if(state.비밀번호===''){
            const obj = {
                메시지: '비밀번호를 입력 하세요.',
                isOpen: true,
                isYesNo: false                        
            }
            dispatch(confirmModalAction(obj));            
            return;
        }

        // 리액트 폼데이터 아이디, 비밀번호 => /hongo/sign_in.php
        const formData = new FormData();
        formData.append('userId', state.아이디)
        formData.append('userPw', state.비밀번호)

        axios({
            url:'/hongo/sign_in.php',
            method:'POST',
            data: formData
        })
        .then((res)=>{
            console.log( res.data )
            if(res.status===200){
                if(res.data===0){
                    const obj = {
                        메시지: '해당 아이디가 없어서 로그인 실패!\n회원가입을 하시고 다시 시도해주세요.',
                        isOpen: true,
                        isYesNo: false                        
                    }
                    dispatch(confirmModalAction(obj))
                    navigate('/sub10SignUpForm');
                }
                else if(res.data===-1){
                    const obj = {
                        메시지: '비밀번호가 틀려서 로그인 실패!\n확인하고 다시 시도해주세요.',
                        isOpen: true,
                        isYesNo: false                        
                    }
                    dispatch(confirmModalAction(obj))
                }
                else {
                    const obj = {
                        메시지: '로그인 성공!',
                        isOpen: true,
                        isYesNo: false                        
                    }
                    dispatch(confirmModalAction(obj));

                    // 로그인 정보 리덕스 signIn.js
                    // 자동로그인 정보 res.data {}
                    dispatch(signInAction({...res.data, 자동로그인: state.자동로그인}));

                    // 메인페이지로 이동
                    navigate('/main');
                }
            }
        })
        .catch((err)=>{
            console.log( err )
        })
    }



    return(
        <main id="sub11SignInForm">
            <section id="section1">

                <div className="top-title">
                    <div className="title-container">
                        <h2>로그인</h2>
                        <span>
                            <a href='!#' onClick={(e)=>onClickA(e, '/')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                            <i className="bi bi-chevron-right"></i>
                            <em>로그인</em>
                        </span>
                    </div>
                </div>
                

                <div className="container">

                    <div className="content">
                        <form id="loginForm" onSubmit={onSubmitLoginForm}>
                            <div className="contents">
                                <ul>
                                    <li>
                                        <div className="gap">
                                            <label htmlFor="userId">사용자 아이디 또는 이메일 주소<i>*</i></label>
                                            <input 
                                                type="text" 
                                                name="userId"
                                                id="userId"

                                                value={state.아이디}
                                                onChange={onChangeUserId}
                                            />
                                        </div>
                                    </li>
                                    <li>
                                        <div className="gap">
                                            <label htmlFor="userId">비밀번호<i>*</i></label>
                                            <input 
                                                type="text" 
                                                name="userPw"
                                                id="userPw"
                                                value={state.비밀번호}
                                                onChange={onChangeUserPw}
                                            />
                                        </div>                                        
                                    </li>
                                    <li>
                                        <div className="gap">
                                            <input 
                                                type="checkbox" 
                                                name="rememberMe"
                                                id="rememberMe"
                                                value={state.자동로그인}
                                                onChange={onChangeRememberMe}
                                            />
                                            <label htmlFor="rememberMe">Remember me</label>                                            
                                        </div>   
                                        
                                    </li>
                                    <li>
                                        <div className="gap">
                                            <input 
                                                type="submit" 
                                                name="submitBtn"
                                                id="submitBtn"
                                                value='LOGIN'
                                                // 서브밋버튼 클릭 전송 구현
                                            />                                            
                                        </div>                                                                                   
                                    </li>
                                    <li>
                                         <div className="gap">
                                            <input 
                                                type="button" 
                                                name="lostYourPassword"
                                                id="lostYourPassword"
                                                value='Lost your password?'
                                            /> 
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    )
}