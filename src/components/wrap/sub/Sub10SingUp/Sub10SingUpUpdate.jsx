import React, { useEffect } from "react";
import './scss/Sub10SignUpForm.scss';
import { useDispatch, useSelector } from "react-redux";
import { confirmModalAction } from "../../../../store/confirmModal";
import { daumPostcodeOpenAction } from "../../../../store/daumPostcode";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import InputComponent from "../../custom/InputComponent.jsx";

export default function Sub10SingUpUpdate(){

    const location = useLocation();


    // 컨펌모달 리듀서
    // eslint-disable-next-line no-unused-vars
    const isOpen = useSelector((state)=>state.confirmModal.isOpen)

    // 네비게이트
    const navigate = useNavigate();

    // 주소 가져오기
    const daumPostcode = useSelector((state)=>state.daumPostcode)

    // 입력상자 휴대폰 선택자 선언
    const userHpRef = React.useRef(); // 유즈래프() 훅
    


    // 컨펌모달 디스패치선언
    const dispatch = useDispatch();    

    const [타이머, set타이머] =  React.useState({
        분: 2,
        초: 59
    })
    
    const [state, setState] = React.useState({
        아이디: '',
        비밀번호: '',
             


        이름:'',
        이름오류메시지: '',

        이메일:'',
        이메일오류메시지: '',
        이메일중복확인: true, // 이메일을 수정하면 false 로 변경
        // 수정페이지에서 초기값 true
        // 입력된 이메일이 내꺼이면 true
        // 입력된 이메일이 중복안된 이메일면 true        
        // 입력된 이메일이 중복이면 false

        휴대폰:'',
        휴대폰오류메시지:'',
        인증번호받기: true,  // 기본 true 버튼 사용 불가 disabled
        인증번호: null,  // 6자리 정수로 발급
        인증번호입력: '',
        버튼텍스트: '인증번호받기',
        휴대폰인증번호성공: true,   // 기본은 true 만약 휴대폰을 수정하면 false로 변경

        우편번호: null,  // 우편번호 주소1
        주소1: null,  // 우편번호 주소1
        주소2: null,

        // 선택
        성별: '선택안함',

        // 선택
        생년: '',   
        생월: '',
        생일: '',
        생년월일오류메시지: '',

    })


    // location state 받기
    React.useEffect(()=>{
        if(location.state){
            // 2. 보내온 아이디로 서버에 폼전송 => signup_table_select.php 조회
            // console.log(location.state.아이디 )

            const formData = new FormData();
            formData.append('userId', location.state.아이디)
    
            axios({
                url:'/hongo/signup_table_select.php',
                method: 'POST',
                data: formData
            })
            .then((res)=>{
    
                if(res.status===200){
                    if(res.data!==0){    

                        console.log( res.data )

                        // dispatch(signupUpdateAction(res.data))
                        setState({
                            ...state,
                            아이디: res.data.아이디,
                            비밀번호: res.data.비밀번호,
                            이름:res.data.이름 ,
                            이메일:res.data.이메일,
                            휴대폰: res.data.휴대폰.replace(/[^0-9]/g, ''),
                            우편번호: `${res.data.주소.split(',')[0]})`,
                            주소1: `${res.data.주소.split(',')[1]})`,
                            주소2: res.data.주소.split(',')[2],
                            성별: res.data.성별,
                            생년: res.data.생년월일.split('-')[0],   
                            생월: res.data.생년월일.split('-')[1],
                            생일: res.data.생년월일.split('-')[2],
                        })
                    }
                }
    
            })
            .catch((err)=>{
                console.log( err )
            });
    

            // 3. 조회결과를 이용 폼 요소에 바인딩 => 확인 => 수정 => 수정하기 => 완료
                        
            
                    // 2. 서버에서 아이디를 이용해서 전체 정보를 가져오기(조회) 
                    // signup_table_select.php 
                    // SELECT * FROM signup_table WHERE userId=아이디
            
                   
                    // 3. 가져온 개인정보를 상태변수에 저장한다. => 폼요소에 자동으로 바인딩된다.
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.state])
    



    // 주소 들어오면 
    useEffect(()=>{
        // 주소 상태변수에 저장
        if(daumPostcode.검색주소!==''){
            setState({
                ...state,
                주소1: `${daumPostcode.우편번호} ${daumPostcode.검색주소}`,  // 우편번호 주소1
                주소2: daumPostcode.상세주소
            })
        }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [daumPostcode])


   

    // 4. 이름
    // 이름을 입력해 주세요.
    // 특수문자는 입력 즉시 삭제된다.
    const onChangeUserName=(e)=>{
        let 이름 = e.target.value.trim();
        let 이름오류메시지= '';
        const regExp = /[`~!@#$%^&*()_\-+=[\]{};:'",.<>/?\\|]/g;

        // 검사 test 조건문
        이름 = 이름.replace(regExp, '');  // 특수문자 즉시 삭제

        if(이름===''){
            이름오류메시지= '이름을 입력해 주세요.';
        }
        else{
            이름오류메시지= '';
        }

        setState({
            ...state,
            이름: 이름,
            이름오류메시지: 이름오류메시지
        })
    }


    // 이메일 중복검사 체크 함수
    const emailCheck=(이메일)=>{
   
        const formData = new FormData();
        formData.append('userId', state.아이디);
        formData.append('userEmail', 이메일);

        axios({
            url: '/hongo/email_duplicate_check.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{
            
            console.log( res.data )

            if(res.status===200){
                let 이메일중복확인 = false;
                if(res.data===1){                    
                   이메일중복확인 = true;
                }
                else if(res.data===2){
                    dispatch(confirmModalAction({
                        메시지: '사용할 수 없는 이메일 입니다.\n다른 이메일을 입력하세요.',
                        isOpen: true,
                        isYesNo: false,
                    }))
                   이메일중복확인 = false;
                }
                else if(res.data===0){
                    dispatch(confirmModalAction({
                        메시지: '사용할 수 있는 이메일 입니다.',
                        isOpen: true,
                        isYesNo: false,
                    }))
                    이메일중복확인 = true;                 
                }
                setState({
                    ...state,
                    이메일중복확인: 이메일중복확인
                })
            }
        })
        .catch((err)=>{
            console.log( err );
        });
    }

    // 이메일 입력상자 떠나면(블러) onBlur
    const onBlurUserEmail=(e)=>{
        emailCheck(e.target.value);
    }

    // 5. 이메일 
    //    이메일을 수정하면 즉 데이터베이스 데이터와 다르면
    //    이메일 중복검사 를 false 로 변경하여 반드시 중복검사
    //    를 할 수 있도록 한다.
    const onChangeUserEmail=(e)=>{
        let 이메일 = e.target.value.trim();
        let 이메일오류메시지 = '';
        const regExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,3}$/gi;

        if(regExp.test(이메일)===true){
            이메일오류메시지= ''
        }
        else{
            이메일오류메시지= '이메일 형식으로 입력해 주세요.'
        }



        setState({
            ...state,
            이메일: 이메일,
            이메일오류메시지: 이메일오류메시지
        })
       
    }

    // 이메일 체크
    useEffect(()=>{

    }, [state.이메일])


    

   


    // 6 휴대폰    
    const onChangeUserHp=(e)=>{
        let 휴대폰 = e.target.value.trim();
        let 휴대폰오류메시지 = '';
        let 인증번호받기 = true;

        const regExp  = /[^0-9]/g;
       
        휴대폰 = 휴대폰.replace(regExp, '')

        if(휴대폰===''){
            휴대폰오류메시지 = '휴대폰 번호를 입력해 주세요.';
            인증번호받기=true;  // 버튼사용불가
        }
        else{
            휴대폰오류메시지 = '';
            // 6-2 인증번호버튼 (사용가/불가 disabled) 
            // => 휴대폰번호 1자이상이면 사용가능
            인증번호받기=false; // 버튼사용가

        }

        setState({
            ...state,
            휴대폰: 휴대폰,
            휴대폰오류메시지: 휴대폰오류메시지,
            인증번호받기: 인증번호받기
        })
    }
 

    // 6-3 인증번호버튼 클릭 이벤트(휴대폰 번호 제한규칙 검사) 통과되면 => 인증번호발급    
    const onClickDisabled=(e)=>{
        e.preventDefault();
        if(state.버튼텍스트==='다른번호입력'){
            setState({
                ...state,
                휴대폰:'',
                휴대폰오류메시지:'',
                인증번호받기: true,
                인증번호: null,
                인증번호입력: '',
                버튼텍스트: '인증번호받기'
            })
            // 선택자(useRef() 훅) 커서 휴대폰 입력상자에서 반짝반짝 대기상태 구현
            userHpRef.current.focus();  // 휴대폰 입력상자 에서 커서 대기
        }
        else{ // 버튼텍스트=> 인증번호받기
            const regExp1 = /^01[0-9]{1}[0-9]{3,4}[0-9]{4}$/g; // ^01시작{1},중간{3,4},끝{4}$
            let authenNum = null;  // 인증번호 6자리 저장 할 변수 

            if(regExp1.test(state.휴대폰)===true){
                authenNum = Math.floor(Math.random()*900000+100000); // 소숫점자리까지 출력

                // 컨펌모달 구현하기
                const obj = {
                    메시지: `인증번호가 발급되었습니다.\n${authenNum}`,
                    isOpen: true,
                    isYesNo: false                
                }
                dispatch(confirmModalAction(obj))

            }
            else{
                // 컨펌모달 구현하기
                const obj = {
                    메시지: "잘못된 휴대폰 번호 입니다. 확인 후 다시 시도 해 주세요.",
                    isOpen: true,
                    isYesNo: false                
                }
                dispatch(confirmModalAction(obj))
            }

            setState({
                ...state,
                인증번호: authenNum
            })
        }
    }

    // 6-3-1 타이머 카운트
    React.useEffect(()=>{
        if(state.인증번호!==null){
            
            let 시작시간 = new Date();                      // 현재(지금) 초기값
            시작시간.setMinutes(시작시간.getMinutes() + 3);  // 초기 설정값

            const timer=()=>{                
                if(new Date() > 시작시간){

                    const obj = {
                        메시지: '유효 시간이 만료되었습니다.\n다시 시도해 주세요.',
                        isOpen: true,
                        isYesNo: false,
                    }
                    dispatch(confirmModalAction(obj));

                    clearInterval(setId);
                   
                }
                else{
                    const 남은시간 = 시작시간 - new Date();
                    let 분 = (남은시간/(1000*60)) % 60 // 분 나머지
                    let 초 = (남은시간/(1000)) % 60;   // 초 나머지
                    set타이머({
                        분: Math.floor(분),
                        초: Math.floor(초)
                    })
                }
            }

            const setId = setInterval(timer, 1000);  // 1초간격으로 타이머함수 호출 실행
            return ()=> clearInterval(setId);     // 타이머 버블링 제거
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.인증번호]); // 로딩시 state.인증번호=null, 인증번호 발급되면 2번 실행 정수 6자리


    // 6-4  인증번호(정수)  입력상자 온체인지 이벤트
    const onChangeUserHpAuthen=(e)=>{
        setState({
            ...state,
            // 인증번호입력: Number(e.target.value)  // 문자형숫자 => 숫자형 변환
            인증번호입력: parseInt(e.target.value)  // 문자형숫자 => 숫자형 변환
        })
    }

    // 6-5  인증번호 확인 버튼 클릭 이벤트
    const onClickUserHpAuthen=(e)=>{
        e.preventDefault();

        let 인증번호 = null;
        let 버튼텍스트 = ''
        let 휴대폰인증번호성공 = false;
        
        if(state.인증번호입력===state.인증번호){
            const obj = {
                메시지: "인증번호가 확인 되었습니다.",
                isOpen: true,
                isYesNo: false
            }
            dispatch(confirmModalAction(obj))  
            인증번호 = null;
            버튼텍스트 = '다른번호입력';
            휴대폰인증번호성공 = true;
        }
        else {
            const obj = {
                메시지: "인증번호가 다릅니다. 확인 후 다시 시도 해 주세요.",
                isOpen: true,
                isYesNo: false
            }
            dispatch(confirmModalAction(obj))  
            인증번호 = state.인증번호;
            버튼텍스트 = state.버튼텍스트;
        }

        // 1 인증번호입력상자 숨김 
        // 2 버튼 텍스트 변경
        setState({
            ...state,
            인증번호: 인증번호,
            버튼텍스트: 버튼텍스트,
            휴대폰인증번호성공: 휴대폰인증번호성공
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

    // 7-3 우편번호 온체인지 이벤트
    const onChangeUserPost=(e)=>{
        setState({
            ...state,
            우편번호: e.target.value.trim()
        })
    }

    // 7-3 주소1 온체인지 이벤트
    const onChangeUserAddress1=(e)=>{
        setState({
            ...state,
            주소1: e.target.value.trim()
        })
    }
    // 7-3 주소2 온체인지 이벤트
    const onChangeUserAddress2=(e)=>{
        setState({
            ...state,
            주소2: e.target.value.trim()
        })
    }

    // 8 성별 이벤트
    const onChangeUserGender=(e)=>{
        setState({
            ...state,
            성별: e.target.value
        })
    }

    // 9-2 생년월일 입력 체크 함수 => if 조건문 switch() { case 조건: break; }
    useEffect(()=>{

        let 생년월일오류메시지 ='';
        
        if(state.생년==='' && state.생월 ==='' && state.생일===''){
            생년월일오류메시지 ='';
        }
        else {     

            const 현재년도 = new Date().getFullYear();
            const 생년 = Number(state.생년);
            const 생월 = Number(state.생월);
            const 생일 = Number(state.생일);

            // 스위치 케이스
            switch(true){
                case String(생년).length < 4:  // 문자열 길이
                    생년월일오류메시지 ='태어난 년도 4자리를 정확하게 입력해주세요.';
                    break;
                case 생년 > 현재년도:
                    생년월일오류메시지 ='미래의 년도  생년월일이 미래로 입력 되었습니다.';
                    break;
                case 생년 >= (현재년도-14):
                    생년월일오류메시지 ='만 14세 미만은 가입이 불가합니다.';
                    break;
                case 생년 < (현재년도-100):
                    생년월일오류메시지 ='생년월일을 다시 확인해주세요. 죄송합니다. 100세 초과는 가입불가합니다.';
                    break;
                case 생월 < 1 ||  생월 > 12:
                    생년월일오류메시지 ='태어난 월을 정확하게 입력해주세요.';
                    break;
                case 생일 < 1 ||  생일 > (new Date(생년, 생월, 0).getDate()) :
                    생년월일오류메시지 ='태어난 일을 정확하게 입력해주세요.';
                    break;
                default:
                    생년월일오류메시지 ='';
                    break;
            }            
        }

        setState({
            ...state,
            생년월일오류메시지: 생년월일오류메시지
        })


    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.생년, state.생월, state.생일])



    // 9-1 생년 생월 생일 통합 코딩정리(리팩토링)
    const onChangeBirth=(e)=>{
        let 생년월일 = e.target.value.trim();

        console.log(e)
        console.log(e.target)
        console.log(e.target.dataset.name)

        const regExp = /[^0-9]/g;
        생년월일 = 생년월일.replace(regExp, '');        
        setState({
            ...state,
            [e.target.dataset.name]: 생년월일  // [생년] / [생월] / [생일]
        })
    }


   


    // 폼전송 클릭 이벤트 onSubmit() 함수
    const onSubmitSignUpForm=(e)=>{
        e.preventDefault();

        // 1. state 모든 속성 비구조화 변수 정리
        const {
            아이디,이름,이메일,이메일중복확인,
            휴대폰,휴대폰인증번호성공,우편번호,주소1,주소2
        } = state;
        
        // 2. 유효성 검사 => 코드정리(리팩토링)
        //    폼 필수 모든 항목 빈값, 검사항목은 true 가 되면 전송 준비완료  
        //    조건에 맞으면 리턴 필요
        const switchData = [
            {조건: 이름==='', 메시지: "이름을 입력하세요"},
            {조건: 이메일==='', 메시지: "이메일을 입력하세요"},
            {조건: 이메일중복확인===false, 메시지: "이메일중복확인 검사를 하세요"},
            {조건: 휴대폰==='', 메시지: "휴대폰 번호를 하세요"},
            {조건: 휴대폰인증번호성공===false, 메시지: "휴대폰 인증받기를 클릭 하세요"},
            {조건: 우편번호===null || 주소1===null || 주소2===null, 메시지: "주소를 검색하여 등록하세요"}
        ]
        for(const {조건, 메시지} of switchData){ // {비구조화} {구조분할할당}
            if(조건){
                const obj = {
                    메시지: 메시지, // 데이터 변수
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj));
                return;  
            }
        }


        // 폼데이터 
        const 휴대폰형식포멧 = 휴대폰.replace(/^(\d{3})(\d{3,4})(\d{4})$/g,'$1-$2-$3')
        const 주소 = `${우편번호}, ${주소1}, ${주소2}`;
        const 생년월일 = `${state.생년}-${state.생월}-${state.생일}`;
        const appendData = [
            {필드: 'userId', 키: 아이디},
            {필드: 'userName', 키: 이름},
            {필드: 'userEmail', 키: 이메일},
            {필드: 'userHp', 키: 휴대폰형식포멧},
            {필드: 'userAddress', 키: 주소},
            {필드: 'userGender', 키: state.성별},
            {필드: 'userBirth', 키: 생년월일}
        ]

        const formData = new FormData();
        appendData.forEach(({필드, 키})=>{
            formData.append(필드, 키)
        })
                                                      
        // 업데이트 signup_update.php
        axios({
            url :'/hongo/signup_update.php',
            method:'POST',
            data: formData
        })
        .then((res)=>{
            if(res.status===200){ // success
                let obj = {}
                if(res.data===1){
                    obj = {
                        메시지: "회원정보가 수정 되었습니다.",
                        isOpen: true,
                        isYesNo: false
                    }   
                    dispatch(confirmModalAction(obj)); 

                    // 컨펌모달을 닫으면 => 홈으로 이동 => 리듀서 변수 닫기 완료 만들어야함.                   
                    navigate('/main');
                                      
                }
                else if(res.data===0){
                    obj = {
                        메시지: "회원정보 수정 실패했습니다.\n확인하고 다시 시도해주세요.",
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
        <main id="sub10SingUpUpdate">
            <section id="section1">
                <div className="container">
                    <div className="title">
                        <h2>회원정보수정</h2>
                        <p><i>*</i><strong>필수입력사항</strong></p>
                    </div>
                    <div className="content">
                        <form onSubmit={onSubmitSignUpForm} autoComplete="off">
                            <ul>
                                <li className="row row1 block1">
                                    <div className="gap">
                                        <label htmlFor="userId"><strong>아이디</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="text" 
                                            name="userId" 
                                            id="userId" 
                                            className="input-text" 
                                            placeholder="아이디를 입력해주세요"
                                            maxLength={16}
                                         
                                            value={state.아이디}
                                            disabled={true}
                                        />
                                        
                                       
                                    </div>
                                </li>
                                <li className="row row2 block1">
                                    <div className="gap">
                                        <label htmlFor="userPw1"><strong>비밀번호</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="password" 
                                            name="userPw1" 
                                            id="userPw1" 
                                            className="input-text" 
                                            placeholder="비밀번호를 입력해주세요"
                                            
                                            value={state.비밀번호}
                                            disabled={true}
                                        />
                                       
                                       
                                    </div>
                                </li>
                               
                                <li className="row row4 block1">
                                    <div className="gap">
                                        <label htmlFor="userName"><strong>이름</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="text" 
                                            name="userName" 
                                            id="userName" 
                                            className="input-text" 
                                            placeholder="이름를 입력해주세요"
                                            value={state.이름}
                                            onChange={onChangeUserName}
                                            
                                        />
                                        
                                        {
                                            state.이름오류메시지!=='' && <p>{state.이름오류메시지}</p>
                                        }
                                    </div>
                                </li>
                                <li className="row row5 block1">
                                    <div className="gap">
                                        <label htmlFor="userEmail"><strong>이메일</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="text" 
                                            name="userEmail" 
                                            id="userEmail" 
                                            className="input-text" 
                                            placeholder="이메일를 입력해주세요"
                                            onChange={onChangeUserEmail}
                                            onBlur={onBlurUserEmail}                                           
                                            value={state.이메일}
                                        />
                                       
                                        {
                                            state.이메일오류메시지 !== '' &&  <p>{state.이메일오류메시지}</p>
                                        }
                                    </div>
                                </li>
                                <li className="row row6 block1">
                                    <div className="gap">
                                        <label htmlFor="userHp"><strong>휴대폰</strong> <i>*</i></label>
                                        <InputComponent 
                                            type="text" 
                                            name="userHp" 
                                            id="userHp" 
                                            className="input-text" 
                                            placeholder="숫자만 입력해주세요."
                                            onChange={onChangeUserHp}
                                            value={state.휴대폰}
                                            ref={userHpRef}
                                        />
                                        <button 
                                            className={state.인증번호받기?"on":''} 
                                            disabled={state.인증번호받기}
                                            onClick={onClickDisabled}
                                        >{state.버튼텍스트}</button>
                                        {
                                          state.휴대폰오류메시지 !=='' &&  <p>{state.휴대폰오류메시지}</p>
                                        }
                                    </div>
                                {
                                    state.인증번호 !== null &&
                                    <div className="gap"> 

                                        <InputComponent 
                                            type="text" 
                                            name="userHpAuthen" 
                                            id="userHpAuthen" 
                                            className="input-text" 
                                            placeholder="숫자만 입력해주세요."
                                            onChange={onChangeUserHpAuthen}
                                            value={state.인증번호입력}
                                        />
                                        
                                        <div className="timer-box">
                                            <span>{String(타이머.분).padStart(2,'0')}</span>
                                            <i>:</i>
                                            <span>{String(타이머.초).padStart(2, '0')}</span>
                                        </div>

                                        <button onClick={onClickUserHpAuthen}>인증번호확인</button>

                                        <p>인증번호가 오지 않는다면, 통신사 스팸 차단 서비스 혹은 휴대폰 번호 차단 여부를 확인해주세요. (컬리 1644-1107)</p>
                                    </div>
                                }
                                </li>  
                                <li className="row row7 block1">
                                {
                                    state.주소1 === null && 
                                    <div className="gap address-find">
                                        <label><strong>주소</strong> <i>*</i></label>
                                        <a href="!#" onClick={onClickAddressSearch}><i className="bi bi-search"></i> <span>주소검색</span></a>
                                        <p style={{color:'#444'}}>배송지에 따라 상품 정보가 달라질 수 있습니다.</p>
                                    </div>
                                }
                                {
                                    state.주소1 !== null && 
                                    <>

                                        <div className="gap address-completed address-post">
                                            <label htmlFor="userAddress1"><strong>우편번호</strong> <i>*</i></label>
                                            <InputComponent 
                                                type="text" 
                                                name="userPost" 
                                                id="userPost" 
                                                className="input-text"
                                                placeholder="우편번호"
                                                value={state.우편번호}
                                                onChange={onChangeUserPost}
                                            />  

                                        </div>

                                        <div className="gap address-completed  address-completed1">
                                            <label htmlFor="userAddress1"><strong>주소</strong> <i>*</i></label>
                                            <InputComponent 
                                                type="text" 
                                                name="userAddress1" 
                                                id="userAddress1" 
                                                className="input-text"
                                                placeholder="검색주소"
                                                value={state.주소1}
                                                onChange={onChangeUserAddress1}
                                            />
                                            <button 
                                                onClick={onClickArressReSerch}
                                            ><i className="bi bi-search"></i>  재검색</button>
                                        </div>

                                        <div className="gap address-completed address-completed2"> 

                                            <InputComponent 
                                                type="text" 
                                                name="userAddress2" 
                                                id="userAddress2" 
                                                className="input-text" 
                                                placeholder="나머지 주소를 입력해주세요."
                                                value={state.주소2}
                                                onChange={onChangeUserAddress2}
                                            />

                                            <p style={{color:'#444'}}>배송지에 따라 상품 정보가 달라질 수 있습니다.</p>
                                        </div>
                                    </>
                                }
                                </li>   
                                <li className="row row8 block1">
                                    <div className="gap">
                                        <label htmlFor="userMale"><strong>성별</strong> </label>

                                        <div className="gender-box">
                                            <label>
                                                <InputComponent 
                                                    type="radio" 
                                                    name="userGender" 
                                                    id="userMale"
                                                    onChange={onChangeUserGender} 
                                                    value={'남자'}                                                    
                                                    checked={state.성별.includes('남자')}  
                                                /> <em>남자</em>
                                            </label>
                                            <label>
                                                <InputComponent 
                                                    type="radio" 
                                                    name="userGender" 
                                                    id="userFemale" 
                                                    onChange={onChangeUserGender} 
                                                    value={'여자'}  
                                                    checked={state.성별.includes('여자')}
                                                /> <em>여자</em>
                                            </label>
                                            <label>
                                                <InputComponent 
                                                    type="radio" 
                                                    name="userGender" 
                                                    id="userNone"
                                                    onChange={onChangeUserGender}                                                     
                                                    value={'선택안함'} 
                                                    checked={state.성별.includes('선택안함')}
                                                /> <em>선택안함</em>
                                            </label>
                                        </div>                                       
                                    </div>
                                </li>   
                                <li className="row row9 block1">
                                    <div className="gap">
                                        <label htmlFor="userYear"><strong>생년월일</strong> </label>

                                        <div className="birth-box">
                                            <ul>
                                                <li>
                                                    <InputComponent 
                                                        type="text" 
                                                        name="userYear" 
                                                        id="userYear" 
                                                        placeholder="YYYY"
                                                        maxLength={4}
                                                        dataName='생년'
                                                        value={state.생년}
                                                        onChange={onChangeBirth}
                                                    />
                                                </li>
                                                <li>
                                                    <i>/</i>
                                                </li>
                                                <li>
                                                    <InputComponent 
                                                        type="text" 
                                                        name="userMonth" 
                                                        id="userMonth" 
                                                        placeholder="MM"
                                                        maxLength={2}
                                                        dataName='생월'
                                                        value={state.생월}                                                         
                                                        onChange={onChangeBirth}
                                                    />
                                                </li>
                                                <li>
                                                    <i>/</i>
                                                </li>
                                                <li>
                                                    <InputComponent 
                                                        type="text" 
                                                        name="userDate" 
                                                        id="userDate" 
                                                        placeholder="DD"
                                                        maxLength={2}
                                                        dataName='생일'
                                                        value={state.생일}         
                                                        onChange={onChangeBirth}
                                                    />                                                    
                                                </li>
                                            </ul>
                                            
                                        </div>                                     

                                        {
                                           state.생년월일오류메시지 !==''  && 
                                           <p>{state.생년월일오류메시지}</p>
                                        }

                                    </div>
                                </li>
                                
                            </ul>

                            <div className="button-box update">
                                <button type="submit">수정하기</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
             
        </main>
    )
}