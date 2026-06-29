import React from "react";
import './scss/Section4Component.scss';
import axios from "axios";
import useCustomA from "../custom/useCustomA";
import { useDispatch } from "react-redux";
import {confirmModalAction} from '../../../store/confirmModal.js'

const Section4Component = React.forwardRef((props, ref)=>{

    const dispatch = useDispatch();
    const {onClickA} = useCustomA();

    // 1. 이메일 상태변수
    const [state, setState] = React.useState({
        이메일: ''
    });

    // 2. 이메일 입력상자 키보드 입력 이벤트
    const onChangeUserEmail=(e)=>{
        setState({
            이메일: e.target.value
        })
    }


    // 3. 전송버튼 클릭 이벤트
    //    axios 전송 => email_table_insert.php
    const onClickSubmit=(e)=>{
        e.preventDefault();

        const formData = new FormData();
        formData.append('userEmail', state.이메일)

        axios({
            url: '/hongo/email_insert.php', // 프록시(proxy) 서버 사용 
            method: 'POST',
            data: formData
        })
        .then((res)=>{
            console.log( res.data )
            if(res.status===200){
                if(res.data===1){
                    dispatch(confirmModalAction({
                        메시지: '이메일 URL 잘받았습니다. 빠른시간안에 쇼핑정보 보내 드리겠습니다.',
                        isOpen: true,
                        isYesNo: false
                    }))
                }
                else if(res.data===-1){
                    dispatch(confirmModalAction({
                        메시지: '이미 전송된 이메일 URL 입니다. 확인하고 다시 전송 해주세요',
                        isOpen: true,
                        isYesNo: false
                    }))
                }
                else{
                    dispatch(confirmModalAction({
                        메시지: '이메일 URL 확인하고 다시 전송 해주세요',
                        isOpen: true,
                        isYesNo: false
                    }))
                }
            }
        })
        .catch((err)=>{
            console.log( 'AXIOS 전송 실패!' );
            console.log( err );
        });
    }

    return (
        <section id="section4" className="section" ref={ref}>
            <div className="container">                
                <div className="content">
                    <div className="left">
                        <div className="gap">
                            <img src="./images/home-page-fashion-look-book-new.jpg" alt="" />
                            <div className="title">
                                <ul>
                                    <li><h2>The new collections</h2></li>
                                    <li><h3>LOOK<br />BOOK</h3></li>
                                    <li><a href='!#' onClick={(e)=>onClickA(e, null)}>THE LOOKBOOK</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="right">
                        <div className="gap">
                            <img src="./images/home-page-fashion-newsletter-bg.jpg" alt="" />
                            <div className="title">
                                <ul>
                                    <li><h2>HURRY!</h2></li>
                                    <li><h3>NEWSLETTER AND GET DISCOUNT 25% OFF</h3></li>
                                    <li><h4>Sign up for newsletter and<br/>get 10% cash back offer</h4></li>
                                    <li>
                                        <form onSubmit={onClickSubmit}>
                                            <div className="email-box">
                                                <input 
                                                  type="email" 
                                                  name="userEmail" 
                                                  id="userEmail" 
                                                  placeholder="Enter your email..."
                                                  onChange={onChangeUserEmail}  
                                                />
                                                <button type="submit">
                                                    <span>SUBSCRIBE</span> 
                                                    <i className="bi bi-arrow-right-short"></i>
                                                </button>
                                            </div>
                                        </form>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
})
export default Section4Component;