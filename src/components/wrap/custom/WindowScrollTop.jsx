import React from 'react';
import { useLocation } from 'react-router-dom';

export default  function WindowScrollTop(props) {

    const location = useLocation();


    // 리액트는 싱글페이지 앱 SPA
    // 스크롤 탑값을 맨위로 이동
    React.useEffect(()=>{

        window.scrollTo({top:0, left:0, behavior: 'smooth'});

    }, [location.key])

    return null;
}