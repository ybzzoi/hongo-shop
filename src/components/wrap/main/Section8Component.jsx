import React,{useState, useEffect} from "react";
import './scss/Section8Component.scss';
import useCustomA from "../custom/useCustomA";

const Section8Component = React.forwardRef((props, ref)=>{

    const {onClickA} = useCustomA();

    const [state, setState] = useState({
        슬라이드: []
    });

    useEffect(()=>{
        fetch('./data/main/section8/slide.json',{method:'GET'})
        .then((res)=>res.json())
        .then((data)=>{
            setState({
                슬라이드: data.슬라이드
            })
        })
        .catch((err)=>{
            console.log( err )
        })
    }, []);


    // 슬라이드 구현
    useEffect(()=>{
        // 메인슬라이드 구현
        let cnt=0;
        let setId=0;
        const slideWrap = document.querySelector('#section8 .slide-wrap');  
        const img = document.querySelectorAll('#section8 .slide-wrap .img');  

        // 모바일전용 touchstart 손가락 터치 시작
        // 모바일전용 touchend   손가락 터치 끝
        // 모바일전용 touchmove  손가락 터치 무브(이동)
        // 터치할 때 이미지에 이벤트를 제거 => 드래그 앤 드롭에서 발생되는 방해 이벤트 제거
        img.forEach((item)=>{
            item.addEventListener('dragstart', function(e){ // 데스탑 터치스타트 이벤트
                    e.preventDefault();
            })
        })


        function mainSlide(){              
            if(cnt>2){
                    cnt = 0;
                    slideWrap.style.transition = 'left 0.3s ease-in-out';
                    slideWrap.style.left = `${-191.6666667 *  0}px`;               
            }
            else{
                    slideWrap.style.transition = 'left 0.3s ease-in-out';
                    slideWrap.style.left = `${-191.6666667 * cnt}px`;
            }
        }
        function nextCout(){
            cnt++;
            mainSlide();
        }
        function autoTimer(){
            clearInterval(setId);
            setId = setInterval(nextCout, 4000)
        }
        autoTimer();



        // 마우스 드래그 앤 드롭(Drag & Drop) 구현
        // 1. 마우스 다운 이벤트 리스너 등록
        // 2. 마우스 무브 이벤트 리스너 등록
        // 3. 마우스 업   이벤트 리스너 등록
        let mouseDown = false;
        let dragStart = null;
        let dragEnd   = null;

        // 0. 마우스 클릭 이벤트 리스너 등록  click => 새로고침 제거
        slideWrap.addEventListener('click', (event)=>{
            event.preventDefault();
        })
        
        // 1. 마우스 다운 이벤트 리스너 등록  touchstart
        slideWrap.addEventListener('mousedown', (event)=>{
            autoTimer();
            mouseDown = true;
            dragStart = event.clientX - (slideWrap.getBoundingClientRect().left - 377.5);  // 현재 mousedown 좌표
        })
        // 1. 터치스타트 이벤트 리스너 등록  touchstart
        slideWrap.addEventListener('touchstart', (event)=>{
            mouseDown = true;
            dragStart = event.changedTouches[0].clientX  - (slideWrap.getBoundingClientRect().left - 377.5);  // 현재 mousedown 좌표
        })

        // 2. 마우스 무브 이벤트 리스너 등록 => 마우스 다운 이면 동작  touchmove
        slideWrap.addEventListener('mousemove', (event)=>{
            if(!mouseDown) return;
            dragEnd = event.clientX;
            slideWrap.style.transition = 'left 0s ease-in-out';
            slideWrap.style.left = `${dragEnd - dragStart}px`;
        })
        // 2. 터치 무브 이벤트 리스너 등록 => 마우스 다운 이면 동작  touchmove
        slideWrap.addEventListener('touchmove', (event)=>{
            if(!mouseDown) return;
            dragEnd = event.changedTouches[0].clientX;
            slideWrap.style.transition = 'left 0s ease-in-out';
            slideWrap.style.left = `${dragEnd - dragStart}px`;
        })

        // 3. 마우스 업   이벤트 리스너 등록 터치끝 touchend
        slideWrap.addEventListener('mouseup',   (event)=>{
            mouseDown = false;   

            if(dragEnd - dragStart < 0){  // 다음슬라이드                         
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값
                    if(cnt>2){
                        cnt=2;
                    }
            }        
                    
            if(dragEnd - dragStart > 0){  // 이전슬라이드 
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값                         
                    if(cnt>0){
                        cnt=0;
                    }
            } 
            
            mainSlide(); // 메인슬라이드 함수 호출  
        })
        // 3. 터치앤드   이벤트 리스너 등록 터치끝 touchend
        slideWrap.addEventListener('touchend',   (event)=>{
            mouseDown = false;   

            if(dragEnd - dragStart < 0){  // 다음슬라이드                         
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값
                    if(cnt>2){
                        cnt=2;
                    }
            }        
                    
            if(dragEnd - dragStart > 0){  // 이전슬라이드 
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값                         
                    if(cnt>0){
                        cnt=0;
                    }
            } 
            
            mainSlide(); // 메인슬라이드 함수 호출  
        })
        // 도큐먼트 예외처리
        // 3. 마우스 업   이벤트 리스너 등록
        document.addEventListener('mouseup',   (event)=>{
            if(!mouseDown) return;
            mouseDown = false;   

            if(dragEnd - dragStart < 0){
                    console.log( '다음슬라이드 ');
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값
                    if(cnt>2){
                        cnt=2;
                    }
            }        
                    
            if(dragEnd - dragStart > 0){
                    cnt = Math.round(Math.abs(dragEnd - dragStart) / 191.6666667); //absolute 앱솔루트 절대값                         
                    if(cnt>0){
                        cnt=0;
                    }
            } 
            
            mainSlide(); // 메인슬라이드 함수 호출  
        })

    },[state.슬라이드])



    return (
        <section id="section8" className="section" ref={ref}>
            <div className="container">
                <div className="title hide"><h2>section8 gallery</h2></div>
                <div className="content">
                    <div className="slide-container">
                        <div className="slide-view">
                            <ul className="slide-wrap">
                            {
                                state.슬라이드.map((item, idx)=>
                                    <li className={`slide slide${idx+1}`} key={item.id} data-key={item.id}>
                                        <a href='!#' onClick={(e)=>onClickA(e, null)} className="gap" title={`slide${idx}`}>
                                            <img className="img" src={item.이미지} alt="" />
                                        </a>
                                    </li>                                
                                )
                            }
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section> 
    )
})
export default Section8Component;