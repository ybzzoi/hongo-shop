import React from 'react';
import './scss/MainModalComponent.scss';
import { useDispatch, useSelector } from 'react-redux';
import { mainModalAction } from '../../store/mainModal';
import { useCookies } from 'react-cookie';
import useCustomA from './custom/useCustomA';

export default function MainModalComponent(props) {

    const {onClickA} = useCustomA();

    // 1. 유즈 쿠키() 훅 선언
    // cookies =>  쿠키s값 가져오기 겟쿠키
    // setCookie => 쿠키설정 셋쿠키
    // const [cookies, setCookie, removeCookie] = useCookies();
    const [,setCookie,] = useCookies();

    const dispatch = useDispatch();    
    const imgSrc = useSelector((state)=>state.mainModal.imgSrc )

    // 모달닫기 
    const onClickMainModalClose=(e)=>{
        e.preventDefault();
        const obj = {
            imgSrc: '',
            isOpen: false
        }
        // 디스패치(메인모달액션메서드(obj))
        dispatch(mainModalAction(obj))
    }

    // 하룻동안 열리지 않음 버튼 클릭 이벤트
    // 1. 모달창 닫기
    // 2. 쿠키 기한(만료일) 설정
    const onClickMainModalCloseCookie=(e)=>{
        e.preventDefault();

        // 1. 모달창 닫기
        const obj = {
            imgSrc: '',
            isOpen: false
        }
        // 디스패치(메인모달액션메서드(obj))
        dispatch(mainModalAction(obj))

        // 2. 셋쿠키 설정
        // 쿠키 만료일(expires) 1일 쿠키 설정 
        let toDay = new Date(); // 현재 날짜
        toDay.setDate(toDay.getDate() + 1)     // 일 설정 30 = 29 + 1
        // setCookie('쿠키이름 NAME','쿠키값 VALUE',{path:'/', 만료일: 날짜}); // 구성요소 문법
        setCookie('HONGO_MAIN_MODAL','MAIN_MODAL_CLOSE_1DAY',{path:'/', expires: toDay}); // 구성요소 문법
        
    }



    return (
        <div id='mainModal'>
            <div className="container">
                <div className="content">
                    <div className="image-box">
                        <a href="!#" onClick={(e)=>onClickA(e, null)}>
                            <img src={imgSrc} alt="" />
                        </a>
                    </div>
                    <div className="button-box">
                        <button onClick={onClickMainModalCloseCookie}>하룻동안 열리지 않음</button>
                        <button onClick={onClickMainModalClose}>닫기</button>
                    </div>
                </div>
            </div>
        </div>
    );
}