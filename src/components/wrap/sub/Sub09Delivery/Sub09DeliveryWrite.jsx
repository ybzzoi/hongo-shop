import React, { useState } from "react";
import './scss/Sub09DeliveryWrite.scss';
import useCustomA from "../../custom/useCustomA";
import InputComponent from "../../custom/InputComponent";
import { useDispatch, useSelector } from "react-redux";
import { daumPostcodeOpenAction } from "../../../../store/daumPostcode";
import { useLocation, useNavigate } from "react-router-dom";
import { confirmModalAction } from '../../../../store/confirmModal';
import axios from "axios";

export default function Sub09DeliveryWrite(){

    const navigate = useNavigate();
    const location = useLocation();

    // 주소 가져오기
    const daumPostcode =  useSelector((state)=>state.daumPostcode)

    const dispatch = useDispatch();
    const {onClickA} = useCustomA();
    const [state, setState] = useState({
        아이디: location.state.아이디,
        이름: '',
        휴대폰: '',
        기본배송지: false,
        배송요청: '문앞에 두세요!',
        우편번호: null,
        주소1: null,
        주소2: null
    });

   // 주소 들어오면 
    React.useEffect(()=>{
        // 주소 상태변수에 저장
        if(daumPostcode.검색주소!==''){
            setState({
                ...state,
                우편번호: daumPostcode.우편번호,  // 우편번호
                주소1: daumPostcode.검색주소,  // 주소1
                주소2: daumPostcode.상세주소  // 주소2
            })
        }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [daumPostcode])



    // 아이디
    const onChangeDeliveryUserId=(e)=>{
        setState({
            ...state,
            아이디: e.target.value
        })
    }

    // 이름
    const onChangeDeliveryName=(e)=>{
        setState({
            ...state,
            이름: e.target.value
        })
    }


    // 휴대폰
    const onChangeDeliveryHp=(e)=>{
        setState({
            ...state,
            휴대폰: e.target.value
        })
    }
   
    // 배송요청
    const onChangeDeliveryYochung=(e)=>{
        setState({
            ...state,
            배송요청: e.target.value
        })
    }

    // 우편번호
    const onChangeDeliveryPost=(e)=>{
        setState({
            ...state,
            우편번호: e.target.value
        })
    }

    // 주소1
    const onChangeDeliveryAddress1=(e)=>{
        setState({
            ...state,
            주소1: e.target.value
        })
    }

    // 주소2
    const onChangeDeliveryAddress2=(e)=>{
        setState({
            ...state,
            주소2: e.target.value
        })
    }


    // 7-1 주소검색 버튼 클릭 이벤트
    const onClickAddressSearch=(e)=>{
        e.preventDefault();
        dispatch(daumPostcodeOpenAction(true));
    }

    // 7-2 주소 재검색 버튼 클릭 이벤트
    const onClickArressReSerch=(e)=>{
        e.preventDefault();
        dispatch(daumPostcodeOpenAction(true));
    }


    // 기본배송지
    const onChangeDeliveryDefault=(e)=>{
        setState({
            ...state,
            기본배송지: e.target.checked
        })

    }





    const onSubmitDeliveryForm=(e)=>{
       e.preventDefault();

        // 1. state 모든 속성 비구조화 변수 정리
        const {
            아이디, 이름, 휴대폰, 기본배송지, 배송요청, 우편번호, 주소1, 주소2
        } = state;
        
        // 2. 유효성 검사 => 코드정리(리팩토링)
        const switchData = [
            {조건: 아이디==='', 메시지: "아이디를 입력하세요"},
            {조건: 이름==='', 메시지: "이름을 입력하세요"},
            {조건: 휴대폰==='', 메시지: "휴대폰 번호를 하세요"},
            {조건: 배송요청==='', 메시지: "배송요청을 하세요"},
            {조건: 우편번호===null || 주소1===null || 주소2===null, 메시지: "주소를 검색하여 등록하세요"},
        ]
        for(const {조건, 메시지} of switchData){ // {비구조화} {구조분할할당}
            if(조건){
                const obj = {
                    메시지: 메시지, // 데이터 변수
                    isOpen: true,
                    isYesNo: false
                }                
                dispatch( confirmModalAction(obj));
                return;  
            }
        }


        // 폼데이터 
        const 휴대폰형식포멧 = 휴대폰.replace(/^(\d{3})(\d{3,4})(\d{4})$/g,'$1-$2-$3')
        const appendData = [
            {필드: 'userId', 키: 아이디},
            {필드: 'deliveryName', 키: 이름},
            {필드: 'deliveryHp', 키: 휴대폰형식포멧},
            {필드: 'deliveryDefault', 키: 기본배송지 ? 1 : 0},
            {필드: 'deliveryYochung', 키: 배송요청},
            {필드: 'deliveryPost', 키: 우편번호},
            {필드: 'deliveryAddress1', 키: 주소1},
            {필드: 'deliveryAddress2', 키: 주소2},            
        ]

        const formData = new FormData();
        appendData.forEach(({필드, 키})=>{
            formData.append(필드, 키)
        })

        axios({
            url :'/hongo/delivery_insert.php',
            method:'POST',
            data: formData
        })
        .then((res)=>{
            if(res.status===200){ // success
                let obj = {}
                if(res.data===1){
                    obj = {
                        메시지: "베송지가 등록 되었습니다.",
                        isOpen: true,
                        isYesNo: false
                    }   
                    dispatch(confirmModalAction(obj));
                    // 메인페이지로 이동  
                    setTimeout(()=>{
                        navigate(-1);  // 네비게이트 뒤로가기 1칸 
                        // navigate(-2);  // 네비게이트 뒤로가기 2칸
                    }, 1000)
                                         
                }
                else if(res.data===0){
                    obj = {
                        메시지: "배송지 등록 실패했습ㄴ다.\n확인하고 다시 시도해주세요.",
                        isOpen: true,
                        isYesNo: false
                    }   
                    dispatch(confirmModalAction(obj));                               
                }    
                        
            }
        })
        .catch((err)=>{
            console.log('axios 실패')
            console.log(err)
        })

    }



    return(
        <main id="sub09DeliveryWrite" className="sub">
            <div className="container">
                <div className="top-title">
                    <div className="title-container">
                        <h2>배송지 추가</h2>
                        <span>
                            <a href='!#' onClick={(e)=>onClickA(e, '/main')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                            <i className="bi bi-chevron-right"></i>
                            <em>배송지 추가</em>
                        </span>
                    </div>
                </div>

                <div className="content">

                    <form autoComplete="off" onSubmit={onSubmitDeliveryForm}>
                        <ul>
                            <li>
                                <div className="gap">
                                    <label htmlFor="deliveryUserId"><strong>아이디</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryUserId" 
                                        id="deliveryUserId" 
                                        className="input-text" 
                                        placeholder="아이디를 입력해주세요"
                                        maxLength={16}
                                        onChange={onChangeDeliveryUserId}
                                        value={state.아이디}
                                        disabled={true}
                                    />                                    
                                </div>
                            </li>
                            <li>
                                <div className="gap">
                                    <label htmlFor="deliveryName"><strong>받을 사림 이름</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryName" 
                                        id="deliveryName" 
                                        className="input-text" 
                                        placeholder="이름을 입력해주세요"
                                        maxLength={50}
                                        onChange={onChangeDeliveryName}
                                        value={state.이름}
                                    />                                    
                                </div>
                            </li>
                            <li>
                                <div className="gap">
                                    <label htmlFor="deliveryHp"><strong>휴대폰</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryHp" 
                                        id="deliveryHp" 
                                        className="input-text" 
                                        placeholder="휴대폰을 입력해주세요"
                                        maxLength={13}
                                        onChange={onChangeDeliveryHp}
                                        value={state.휴대폰}
                                    />                                    
                                </div>
                            </li>
                            <li>
                                <div className="gap">
                                    <label htmlFor="deliveryYochung"><strong>배송요청</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryYochung" 
                                        id="deliveryYochung" 
                                        className="input-text" 
                                        placeholder="배송 요청을 입력해주세요"
                                        maxLength={100}
                                        onChange={onChangeDeliveryYochung}
                                        value={state.배송요청}
                                    />                                    
                                </div>
                            </li>
                            <li>
                                <div className="gap">
                                    <label htmlFor="deliveryPost"><strong>우편번호</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryPost"
                                        id="deliveryPost" 
                                        className="input-text" 
                                        placeholder="우편번호를 입력해주세요"
                                        maxLength={50}
                                        onChange={onChangeDeliveryPost}
                                        value={state.우편번호}
                                    />                                    
                                </div>
                            </li>
                            
                            <li className="row row7 block1">
                            {
                                state.주소1 === null && 
                                <div className="gap address-find">
                                    <label><strong>주소</strong> <i>*</i></label>
                                    <a href="!#" onClick={onClickAddressSearch}><i className="bi bi-search"></i> <span>주소검색</span></a>

                                </div>
                            }
                            {
                                state.주소1 !== null && 
                                <>
                                    <div className="gap address-completed  address-completed1">
                                        <label htmlFor="deliveryAddress1"><strong>주소1</strong> <i>*</i></label>
                                    <InputComponent 
                                        type="text" 
                                        name="deliveryAddress1" 
                                        id="deliveryAddress1" 
                                        className="input-text" 
                                        placeholder="주소1를 입력해주세요"
                                        maxLength={250}
                                        onChange={onChangeDeliveryAddress1}
                                        value={state.주소1}
                                    />    
                                        <button 
                                            onClick={onClickArressReSerch}
                                        ><i className="bi bi-search"></i>  재검색</button>
                                    </div>

                                    <div className="gap address-completed address-completed2"> 
                                        <label htmlFor="deliveryAddress2"><strong>주소2</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="text" 
                                            name="deliveryAddress2" 
                                            id="deliveryAddress2" 
                                            className="input-text" 
                                            placeholder="주소2를 입력해주세요"
                                            maxLength={250}
                                            onChange={onChangeDeliveryAddress2}
                                            value={state.주소2}
                                        />                                          
                                    </div>
                                </>
                            }
                            </li>  

                            <li>
                                <div className="gap checkbox">
                                    <label htmlFor="deliveryDefault"><strong>기본배송지</strong></label>
                                    <InputComponent 
                                        type="checkbox" 
                                        name="deliveryDefault" 
                                        id="deliveryDefault" 
                                        className="input-text"                                         
                                        onChange={onChangeDeliveryDefault}
                                        checked={state.기본배송지}
                                    />                                    
                                </div>
                            </li>

                        </ul>


                        <div className="button-box">
                            <button type="submit">저장</button>
                        </div>

                    </form>                        

                </div>
            </div>
        </main>
    )
}