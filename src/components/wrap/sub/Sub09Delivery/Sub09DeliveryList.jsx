import React from "react";
import './scss/Sub09DeliveryList.scss';
import useCustomA  from '../../custom/useCustomA.js';
import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { confirmModalAction } from '../../../../store/confirmModal.js';

export default function Sub09DeliveryList(){
        
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    
    const {onClickA} = useCustomA();

    const [state, setState] = React.useState({
        배송지: []
    });

    const [state2, setState2] = React.useState({
        아이디: ''
    })


    React.useEffect(()=>{

        setState2({
            ...state2,
            아이디: location.state.아이디
        })


        // 로그인 아이디 => location.state.아이디 데이터 가져오기
        const formData = new FormData();
        formData.append('userId', location.state.아이디)

        axios({
            url:'/hongo/delivery_select.php',
            method: 'POST',
            data: formData            
        })
        .then((res)=>{
            if(res.status===200){
                console.log( '배송지 조회 Rest API 성공!!!' );
               if(res.data!==0){

                console.log( res.data );

                   setState({
                        ...state,
                        배송지: res.data  // 배열
                   })
               }
               else{
                    console.log( '배송지 없어요' );
               }               
            }
        })
        .catch((err)=>{
            console.log( '배송지 조회 Rest API 실패!!!' );
            console.log( err );
        })


    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.state])


    // 배송지 삭제
    const onClickDeliveryDelete=(e, idx, 기본배송지)=>{
        e.preventDefault();

        // 기본배송지는 삭제 불가
        if(기본배송지===1){
            const obj = {
                메시지: "기본배송지는 삭제할 수 없습ㄴ다.\n\n다른배송지를 기본배송지로\n지정하고 삭제하세요!",
                isOpen: true,
                isYesNo: false
            }   
            dispatch(confirmModalAction(obj));
            return;  // 리턴문(명령취소) 있으면 아래 else 조건문 사용 안해도 된다.
        }


        // 기본배송지 = 0 인 경우 삭제 가능
        const formData = new FormData();
        formData.append('userId', location.state.아이디)  // 회원 아이디
        formData.append('idx', idx)                      // 배송지 고유 인덱스

        axios({
            url:'/hongo/delivery_delete.php',
            method: 'POST',
            data: formData            
        })
        .then((res)=>{
            if(res.status===200){ // success
                let obj = {}
                if(res.data===1){
                    obj = {
                        메시지: "베송지가 삭제 되었습니다.",
                        isOpen: true,
                        isYesNo: false
                    }   
                    dispatch(confirmModalAction(obj));
                    // 리스트페이지에서 새로고침 제자리 그대로 이동 안함
                    setTimeout(()=>{
                        navigate(0);  // 새로고침 0 그대로 제자리
                    }, 1000)
                                         
                }
                else if(res.data===0){
                    obj = {
                        메시지: "배송지 삭제 실패했습ㄴ다.\n확인하고 다시 시도해주세요.",
                        isOpen: true,
                        isYesNo: false
                    }   
                    dispatch(confirmModalAction(obj));                               
                }                            
            }            
        })
        .catch((err)=>{
            console.log( '배송지 삭제 Rest API 실패!!!' );
            console.log( err );
        })       
    }


    // 배송지 수정
    const onClickDeliveryUpdate=(e, idx)=>{

        // 수정페이지로 이동 => 배송지 DB 테이블에서 에서 수정할 내용 전체 가져오기
        navigate('/sub09DeliveryUpdate', {state: {아이디:location.state.아이디,idx:idx}})

    }


    return(
        <main id="sub09DeliveryList" className="sub">
            <div className="container">
                <div className="top-title">
                    <div className="title-container">
                        <h2>배송지</h2>
                        <span>
                            <a href='!#' onClick={(e)=>onClickA(e, '/main')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                            <i className="bi bi-chevron-right"></i>
                            <em>배송지</em>
                        </span>
                    </div>
                </div>
                <div className="content">
                    <div className="head-box">
                        {/* <button onClick={(e)=>onClickA(e, '/sub09DeliveryWrite', {state: {아이디: location.state.아이디}} )}>배송지 추가</button> */}
                    </div>
                    <div className="list-box">
                      
                      <ul>
                    {
                    state.배송지.map((item)=>
                        <li key={item.idx}  data-key={item.idx}>
                            <div className="gap">
                                <dl>
                                    <dt><em>받을 사람</em>{item.이름}</dt>
                                    {
                                        Number(item.기본배송지)===1 && 
                                        <dd><em>기본배송지</em><i className="bi bi-shop-window"></i> <strong>기본배송지</strong></dd>
                                    }
                                    <dd><em>우편번호</em>{item.우편번호}</dd>
                                    <dd><em>주소1</em>{item.주소1}</dd>
                                    <dd><em>주소2</em>{item.주소2}</dd>
                                    <dd><em>휴대폰</em>{item.휴대폰}</dd>
                                    <dd><em>배송요청</em>{item.배송요청}</dd>
                                    <dd><em>등록일</em>{item.등록일}</dd>
                                    <dd><em>수정일</em>{item.수정일}</dd>
                                </dl>
                                <div className="button-box">
                                    <button onClick={(e)=>onClickDeliveryUpdate(e, item.idx)}>수정</button>
                                    <button onClick={(e)=>onClickDeliveryDelete(e, item.idx, Number(item.기본배송지))}>삭제</button>
                                </div>
                            </div>
                        </li>
                    )    
                    }
                      </ul>

                    </div>
                    <div className="foot-box">
                        <button onClick={(e)=>onClickA(e, '/sub09DeliveryWrite', {state: {아이디: location.state.아이디}} )}>배송지 추가</button>
                    </div>
                </div>
            </div>
        </main>
    )
}