# 04 카카오 주소검색 Rest API 설치 구현

우편번호 검색
Postal code
Post code
Zip code
1. 설치
   npm i react-daum-postcode
   yarn add react-daum-postcode

2. 모달 컴포넌트 UIUX디자인 제작 
   우편번호주소검색API 
   [components]
        [wrap]
            [scss]
                ReactDaumPostcode.scss
            ReactDaumPostcode.jsx


   내부스타일 => 자바스크립트 스타일 

3. 최상위컴포넌트 등록 <ReactDaumPostcode />

4. 상태변수 관리
   최상위컴포넌트 상태관리 
   리덕스 [store] reactDaumPostcode.js 리듀서
   리덕스 [store] state = {
       우편번호: ''
       검색주소: ''
       상세주소: ''
       주소검색api: true
   }

   리덕스 [store] reactDaumPostcodeAction 액션메서드

5. 주소 검색 UIUX 폼디자인 제작 


6. 주소, 엑스트라 어드레스 값 가져오기

address: 기본 주소 (예: "서울 강남구 역삼동")
roadAddress: 도로명 주소 (예: "서울 강남구 강남대로 364")
zonecode: 우편번호 (예: "06236")
jibunAddress: 지번 주소 (예: "서울 강남구 역삼동 825")
buildingName: 건물명 (예: "강남파이낸스센터")
userSelectedType: 사용자가 선택한 주소 타입 (예: "R" - 도로명, "J" - 지번)
userLanguageType: 사용자가 선택한 언어 타입 (예: "KOR" - 한국어)
구현 예시:
JavaScript

    new daum.Postcode({
        oncomplete: function(data) {
            // `data` 객체에서 필요한 정보 추출
            const address = data.address;
            const roadAddress = data.roadAddress;
            const zonecode = data.zonecode;

            // 추출한 정보를 입력 필드에 설정
            document.getElementById('address').value = address;
            document.getElementById('roadAddress').value = roadAddress;
            document.getElementById('zipCode').value = zonecode;

            // 필요에 따라 추가 작업 수행 (예: 상세 주소 입력 필드 활성화)
        }
    }).open();
주의사항:
onComplete 함수는 주소 검색 팝업이 닫힐 때 한 번만 호출됩니다.
data 객체에 담긴 정보는 사용자가 선택한 주소에 따라 달라질 수 있습니다.
필요한 경우, data 객체에 포함된 모든 정보를 활용하여 다양한 작업을 수행할 수 있습니다.


```JS

    var addr = ''; // 주소 변수
    var extraAddr = ''; // 참고항목 변수

    //사용자가 선택한 주소 타입에 따라 해당 주소 값을 가져온다.
    if (data.userSelectedType === 'R') { // 사용자가 도로명 주소를 선택했을 경우
        addr = data.roadAddress;
    } else { // 사용자가 지번 주소를 선택했을 경우(J)
        addr = data.jibunAddress;
    }

    // 사용자가 선택한 주소가 도로명 타입일때 참고항목을 조합한다.
    if(data.userSelectedType === 'R'){
        // 법정동명이 있을 경우 추가한다. (법정리는 제외)
        // 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
        if(data.bname !== '' && /[동|로|가]$/g.test(data.bname)){
            extraAddr += data.bname;
        }
        // 건물명이 있고, 공동주택일 경우 추가한다.
        if(data.buildingName !== '' && data.apartment === 'Y'){
            extraAddr += (extraAddr !== '' ? ', ' + data.buildingName : data.buildingName);
        }
        // 표시할 참고항목이 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
        if(extraAddr !== ''){
            extraAddr = ' (' + extraAddr + ')';
        }
        // 조합된 참고항목을 해당 필드에 넣는다.
        document.getElementById("sample2_extraAddress").value = extraAddr;
    
    } else {
        document.getElementById("sample2_extraAddress").value = '';
    }

    // 우편번호와 주소 정보를 해당 필드에 넣는다.
    document.getElementById('sample2_postcode').value = data.zonecode;
    document.getElementById("sample2_address").value = addr;
    // 커서를 상세주소 필드로 이동한다.
    document.getElementById("sample2_detailAddress").focus();

    // iframe을 넣은 element를 안보이게 한다.
    // (autoClose:false 기능을 이용한다면, 아래 코드를 제거해야 화면에서 사라지지 않는다.)
    element_layer.style.display = 'none';

```