# PHP 웹서버 구현하기
signup_insert.php

    // 폼전송 클릭 이벤트 onSubmit() 함수
    // 최하단에 가입하기 버튼 클릭하면 
    // <form onSubmit='이벤트리스너함수'>모든 폼요소</form>
    // 전송된다.    
    const onSubmitSignUpForm=(e)=>{
        e.preventDefault();

        // 1. state 모든 속성 비구조화 변수 정리
        const {
            아이디,아이디중복확인,비밀번호,비밀번호확인,이름,이메일,이메일중복확인,
            휴대폰,휴대폰인증번호성공,주소1,주소2,이용약관동의,이용약관동의필수항목갯수
        } = state;

        let obj = {}
        // 2. 유효성 검사 
        //    폼 필수 모든 항목 빈값, 검사항목은 true 가 되면 전송 준비완료  
        switch(true){
            case 아이디==='':
                obj = {
                    메시지: "아이디를 입력하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 아이디중복확인===false:
                obj = {
                    메시지: "아이디 중복검사 하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 비밀번호==='':
                obj = {
                    메시지: "비밀번호를 입력하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 비밀번호!==비밀번호확인:
                obj = {
                    메시지: "비밀번호와 비밀번호확인 번호는 일치해야 합니다.\n다시 입력하고 시도하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 이름==='':
                obj = {
                    메시지: "이름을 입력하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 이메일==='':
                obj = {
                    메시지: "이메일을 입력하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 이메일중복확인===false:
                obj = {
                    메시지: "이메일중복확인 검사를 하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 휴대폰==='':
                obj = {
                    메시지: "휴대폰 번호를 하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 휴대폰인증번호성공===false:
                obj = {
                    메시지: "휴대폰 인증받기를 클릭 하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 주소1==='' || 주소2==='':
                obj = {
                    메시지: "주소를 검색하여 등록하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            case 이용약관동의필수항목갯수 < 3:
                obj = {
                    메시지: "이용약관동의 필수 3개를 선택하세요",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))
                break;

            default:

                // 폼데이터 생성
                const formData = new FormData();
                                                    // idx 숫자 자동증가번호 AUTO_INCREMENT AI            
                                                    // 데이터베이스 자동증가저장
                formData.append('userId', 아이디)    // userId 문자열 16
                formData.append('userPw', 비밀번호)  // userPw 문자열 16 => 250 해시함수 때문에 
                formData.append('userName', 이름)    // userName 문자열 100
                formData.append('userEmail', 이메일) // userEmail 문자열 250
                formData.append('userHp', 휴대폰.replace(/^(\d){3}(\d){3,4}(\d){4}$/g,'$1-$2-$3'))    // userHp 문자열 010-7942-5305  010-348-5305 형식으로 저장 13자리
                formData.append('userAddress', `${주소1} ${주소2}`)  // userAddress 문자열 250
                formData.append('userGender', state.성별)  // userGender 문자열 4
                formData.append('userBirth', `${state.생년}-${state.생월}-${state.생일}`) // userBirth 문자열 11 
                formData.append('userService', 이용약관동의) // userService 문자열 250
                                                            // 등록일 현재날짜
                                                            // dateAt 데이터베이스 현재날짜 자동저장

                // 폼데이터 AXIOS API 전송 보낸다. 
                // 닷홈 웹서버 프록시서버주소 => http://moonjong7.dothome.co.kr
                // package.json =>  "proxy": "http://moonjong7.dothome.co.kr"
                // axios url  => /hongo/signup_insert.php 받기 테스트

                axios({
                    url :'/hongo/signup_insert.php',
                    method:'POST',
                    data: formData  // 전송할 모든 요소의 폼데이터
                })
                .then((res)=>{

                    // 삽입  /hongo/signup_insert.php => 전송데이터 
                    // 수정  /hongo/signup_update.php => 전송데이터 

                    // /hongo/signup_insert.php => 전송데이터 
                    // => 데이터베이스 회원가입테이블에 저장하기
                    // 1. 테이블만들기
                    // 2. 테이블 데이터 삽입 INSERT ITO signup_table() VALUES() 삽입 목록 페이지 UIUX 제작 구현 리액트 회원가입
                    //    데이터삽임 SQL문 signup_insert.php 제작  => 닷홈 서버 => FTP => 업로드 => 실행 => DB 테이블 => 확인
                    // 3. 테이블 확인하기 SELECT * FROM signup_table  목록 페이지 UIUX 제작 구현 리액트 목록 관리자페이지 해도 됨
                    // 4. 테이블 확인하기 SELECT * FROM signup_table  삭제 페이지 UIUX 제작 구현 리액트 탈퇴 
                    // 5. 테이블 확인하기 SELECT * FROM signup_table  수정 페이지 UIUX 제작 구현 리액트 수정 signup_update.php
                                        
                    /*
                    DB 접속(열기) SQL

                    DB 삽입 SQL
                    INSERT INTO `signup_table`(`userId`, `userPw`, `userName`,`userEmail`, `userHp`, `userAddress`, `userGender`,  `userBirth`,  `userService`) 
                    VALUES ('moonjong', 'moonjong123', '이순신', 'monseonjong@naver.com', '010-7942-5305', '06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호', '여자', '1970-9-29', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)')                    

                    DB 삽입 SQL 쿼리문 실행문
                    메시지 => 저장 완료되었니다.
                    테이블 확인

                    DB 접속닫기(CLOSE) SQL
                    */
                    console.log('axios 성공')
                    console.log(res.data)

                // axios 성공
                // 
                // <h1>이순신님! 회원가입 테이블에 삽입 성공 되었습니다.</h1>
                // moonjong<br>
                // moonjong123<br>
                // $2y$10$Wp88vJ/swoa7osF5eeWZm.DUgus63X3s7S0h4W4zsBoqHb8o23Sr6<br>
                // 이순신<br>
                // monseonjong@naver.com<br>
                // 01079425305<br>
                // 06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호<br>
                // 여자<br>
                // 2010-9-29<br>
                // 이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)<br></br>                    

                })
                .catch((err)=>{
                    console.log('axios 실패')
                    console.log(err)
                })


                // axios();
                // 1. 데이터베이스 일반 회원가입 테이블 만들기
                // 2. 플록시 서버 설정 닷홈주소
                // 3. 데이터베이스 인증 헤더문
                // 4. PHP SQL 입력 데이터 INSER INTO 회원가입 테이블 입력 테스트               
                // 5. 폼전송내용을 PHP SQL 입력 데이터 INSER INTO 회원가입 테이블 입력 확인
                // 6. 가입성공하면 네비게이트 사용 홈으로 이동하고 마친다. 성공
                 obj = {
                    메시지: "유효성 검사를 무사히 통과하여 폼 전체 내용 전송합니다.",
                    isOpen: true,
                    isYesNo: false
                }
                dispatch(confirmModalAction(obj))                
                
        }
       


    }

   