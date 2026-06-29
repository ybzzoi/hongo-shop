import { useNavigate } from 'react-router-dom';

// 모든 a 태그의 온클릭 이벤트를 커스텀 훅으로 제작
export default function useCustomA(props) {

    // 라우터 네비게이트 선언 등록
    const navigate = useNavigate();

    const onClickA=(e, href, data, beValue)=>{
        e.preventDefault();
        
        if(href===null){
            return;
        }

        // 외부링크 http:// https://  /^https?:\/\//     \/\/ => //
        const regExp = /^https?:\/\//;
        if(regExp.test(href)){
            window.open(href);  // 새창 띄우기
            return;
        }

       
        // 내부링크 => 라우터 구현
        // /main#section3  => pathname => /main     hash => #section3
        if(data){
            navigate(href, data);  // 전송할 데이터가 있다면 state 전달
        }        
        else if(href==='/'){        
            navigate('/main');        // / => '/main'  홈
        }
        else{       
            navigate(href);        // state 데이터 없는경우 => location 발생
        }
    
    
        // 목적: 싱글페이지에서 문제점 현재 위치 그대로 이동하는 이슈 => 맨위로 자동으로 이동
        if(beValue){
           window.scrollTo({top:0, left:0, behavior: beValue});
        }
        else{
            window.scrollTo({top:0, left:0, behavior: 'auto'});
        }

    }


    return {
        onClickA
    };
}