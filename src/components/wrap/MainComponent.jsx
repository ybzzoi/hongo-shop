import React, {useEffect} from "react";
import Section1Component from "./main/Section1Component.jsx";
import Section2Component from "./main/Section2Component.jsx";
import Section3Component from "./main/Section3Component.jsx";
import Section4Component from "./main/Section4Component.jsx";
import Section5Component from "./main/Section5Component.jsx";
import Section6Component from "./main/Section6Component.jsx";
import Section7Component from "./main/Section7Component.jsx";
import Section8Component from "./main/Section8Component.jsx";
import './scss/MainComponent.scss';

export default function MainComponent(){

     const sectionRefs = React.useRef([]);  // 자식요소 [8]개 섹션 선언

     useEffect(()=>{
          try{
               // 패럴럭스 구현
               const winHeigh = window.innerHeight;

               const onScroll = () => {
                    const scrollPos = window.scrollY + winHeigh;

                    if(window.scrollY === 0){ // 스크롤탑값이 0 이면                        
                        
                         sectionRefs.current.forEach((section)=>{
                              if(section){
                                   section.classList.remove('on');  //  초기화 
                              }
                         })
                    }
                    else {
                         sectionRefs.current.forEach((section)=>{
                              if(section && (scrollPos > section.offsetTop) ){ // 해당 섹션에 도달하면
                                   section.classList.add('on');  // 패럴럭스 애니메이션 구현
                              }
                         })
                    }
               }               
               window.addEventListener('scroll', onScroll);  // 스크롤 이벤트 리스너 등록
               return ()=> window.removeEventListener('scroll', onScroll) // 스크롤 이벤트 리스너 제거
          }
          catch(err){
               return;
          }
     }, [])



    return (
        <main id="main">
            <Section1Component ref={(el) => (sectionRefs.current[0] = el)} />
            <Section2Component ref={(el) => (sectionRefs.current[1] = el)} />
            <Section3Component ref={(el) => (sectionRefs.current[2] = el)} />
            <Section4Component ref={(el) => (sectionRefs.current[3] = el)} />
            <Section5Component ref={(el) => (sectionRefs.current[4] = el)} />
            <Section6Component ref={(el) => (sectionRefs.current[5] = el)} />
            <Section7Component ref={(el) => (sectionRefs.current[6] = el)} />
            <Section8Component ref={(el) => (sectionRefs.current[7] = el)} />
        </main>
    )
}