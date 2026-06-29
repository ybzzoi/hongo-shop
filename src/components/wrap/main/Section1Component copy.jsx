import React from "react";
import './scss/Section1Component.scss';
import useCustomA from "../custom/useCustomA";

const Section1Component = React.forwardRef((props, ref) => {
    // 1.리액트 상태변수는 컴포넌트의 JSX 랜더링에 필요한 변수
    // 2.단순한 변수이면서 컴포넌트의 JSX 선택하고, 변수로도 사용가능한 변수 useRef()
    // 3.단순한 JS 변수는 계산에 사용되는 일반변수 컴포넌트의 랜더링에 관계없다. 페이지네이션필요

    const {onClickA} = useCustomA();       // 전체 컴포넌트의 a 링크를 중앙집중식 관리
    const [state, setState] = React.useState({
        슬라이드: []
    });

    // 메인슬라이드 구현 기본 상태변수
    const slideWrap = React.useRef();          // 슬라이드 선택자
    const [cnt, setCnt]  = React.useState(0);  // cnt 증(+) 감(-)에 따라 메인슬라이드함수 호출 실행
    
    const id = React.useRef(null);             // 오토타이머 셋터 메모리 할당 값

    // 터치스와이프 변수
    let mouseDown = React.useRef(false);
    let touchStart = React.useRef(0);
    let touchEnd = React.useRef(0);
     
    // 드래앤드롭 변수          
    let dragStart = React.useRef(0);
    let dragEnd = React.useRef(0);

     // 로딩시 실행
     React.useEffect(()=>{
          fetch('./data/main/section1/main_slide.json', {method:'GET'})
          .then((response)=> response.json() )
          .then((data)=>{
               setState({
                    슬라이드: data.슬라이드
               })
          })
          .catch((err)=>{
               console.log(err)
          });

     }, []);


    // 1. 메인슬라이드 함수와 양쪽끝 리턴 초기화
    // 1-1 메인슬라이드 함수
    const mainSlide=()=>{
          slideWrap.current.style.transition = 'left 0.6s';
          slideWrap.current.style.left = `${-100 * cnt}%`;                   
    }

    // 1-2 양쪽끝(다음,이전슬라이드) 리턴 초기화 => 트랜지션 애니메이션 움직임 끝나고 실행
    const onTransitionEndEvent=()=>{
        if(cnt>=3){
            autoTimer(); // count = 0;
            slideWrap.current.style.transition = 'none';
            slideWrap.current.style.left = `${-100 * 0}%`;
            setTimeout(()=>{
                setCnt(0);
            }, 10);
        }
        if(cnt<0){
            autoTimer();
            slideWrap.current.style.transition = 'none';
            slideWrap.current.style.left = `${-100 * 2}%`;
            setTimeout(()=>{
                setCnt(2);
            }, 10);
        }
    }
    

    // 2.   다음이전카운트함수
    // 2-1. 다음카운트함수
    const nextCount=()=>{
          setCnt(cnt=>cnt+1)
    }
    // 2-2. 다음카운트함수
    const prevCount=()=>{
          setCnt(cnt=>cnt-1)
    }

    // 3. 다음이전카운트 cnt 변화를 감지(추적자 와처)
    React.useEffect(()=>{
         mainSlide();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cnt]);

    // 4. 오토타이머 함수
    const autoTimer=()=>{
        let count = 0;
        clearInterval(id.current);
        id.current = setInterval(()=>{
            count++;
            nextCount();
            console.log( '컴포넌트 마운트시(로딩시) 실행', count)
            console.log( '타이머 메인메로리의 할당 값', id.current)
        }, 4000)
        return ()=> clearInterval(id.current); // 언마운트시 실행
    }


    // 5. 오토타이머 함수 로딩시 실행
    //    4초에 한번씩 => 타이머 호출 실행

    React.useEffect(()=>{
        // 마운트시 실행
        console.log('마운트시 실행');
        autoTimer();

        function unMountfn(){
            console.log('다른페이지로 이동하면 언마운트시 실행');
            // 언마운트 될 때 메인슬라이드 타이머를 완전 중진
            clearInterval(id.current); // 언마운트시 실행 타이머를 완전 중진
        }

        // 언마운트
        return () => unMountfn();
        // return () => clearInterval(id.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);




    // 6. 다음이전 버튼 클릭 이벤트
    // 6-1 다음 슬라이드 클릭 이벤트
    const onClickNext=(e)=>{
          e.preventDefault();
          autoTimer();
          nextCount();
    }

    // 6-2 이전 슬라이드 클릭 이벤트
    const onClickPrev=(e)=>{
          e.preventDefault();
          autoTimer();
          prevCount();
    }


    ////////////////////////////////////////////////////////////
    // 터치스와이프 & 드래그앤드롭
    ////////////////////////////////////////////////////////////
    // 1. 터치스와이프 & 드래그앤드롭 마우스다운
    // 1-1 마우스다운 : 터치시작 => 데스크탑(PC)
    const onMouseDownEvent=(e)=>{        
        autoTimer();
        touchStart.current = e.clientX;
        mouseDown.current = true;
        dragStart.current = e.clientX - (slideWrap.current.getBoundingClientRect().left + (window.innerWidth-15))
    }
    // 1-2. 터치스와이프 & 드래그앤드롭  터치스타트 : 터치시작 => 태블릿, 모바일(Mobile)
    const onTouchStartEvent=(e)=>{                    
        autoTimer();
        touchStart.current = e.changedTouches[0].clientX; // 모바일
        mouseDown.current = true;
        dragStart.current = e.changedTouches[0].clientX - (slideWrap.current.getBoundingClientRect().left + (window.innerWidth-15))
    }


    // 2. 터치스와이프 & 드래그앤드롭 마우스업
    // 2-1 마우스업 : 터치끝 => 데스크탑(PC)               
    const onMouseUpEvent=(e)=>{
        touchEnd.current = e.clientX;
        if(touchStart.current - touchEnd.current > (window.innerWidth-15)/2  ){ 
            nextCount();
        }
        else{
            mainSlide();
        }
        if(touchStart.current - touchEnd.current < -(window.innerWidth-15)/2 ){
                    prevCount()
        }                    
        else{
            mainSlide();
        }
        mouseDown.current = false;  // 드래그 끝내야 한다.       
    }
    // 2-2 터치스와이프 & 드래그앤드롭 터치앤드 : 터치끝 => 태블릿, 모바일
    const onTouchEndEvent=(e)=>{
        touchEnd.current = e.changedTouches[0].clientX;
        if(touchStart.current - touchEnd.current > (window.innerWidth-15)/2  ){ 
            nextCount()
        }
        else{
            mainSlide();
        }
        if(touchStart.current - touchEnd.current < -(window.innerWidth-15)/2 ){
            prevCount()
        }                    
        else{
            mainSlide();
        }
        mouseDown.current = false;  // 드래그 끝내야 한다.
        
    } 


    // 터치스와이프 & 드래그앤드롭 예외상황
    // 2-3 터치스와이프 마우스업 : 터치끝 => 데스크탑(PC)    
    React.useEffect(()=>{
        // 마우스 slideWrap 영역 범위를 벗어나면 도큐먼트에서 이벤트 발생 한다.
        document.addEventListener('mouseup', (e)=>{
            if(mouseDown.current===false) return; // 마우업이 이벤트 발생되면 취소
            touchEnd.current = e.clientX;
            if(touchStart.current - touchEnd.current > (window.innerWidth-15)/2  ){ 
                nextCount()
            }
            else{
                mainSlide();
            }
            if(touchStart.current -touchEnd.current < -(window.innerWidth-15)/2 ){
                        prevCount()
            }                    
            else{
                mainSlide();
            }
            mouseDown.current = false;  // 드래그 끝내야 한다.
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    // 3. 터치스와이프 & 드래그앤드롭
    // 3-1. 마우스무브: 드래그 앤 드롭
    const onMouseMoveEvent=(e)=>{
        if(mouseDown.current===false) return;  
        dragEnd.current = e.clientX;             
        slideWrap.current.style.transition = 'none';
        slideWrap.current.style.left = `${dragEnd.current - dragStart.current}px` 
    }
    // 3-2. 핑거(손가락)터치 터치무브: 드래그 앤 드롭
    const onTouchMoveEvent=(e)=>{
        if(mouseDown.current===false) return;  
        dragEnd.current = e.changedTouches[0].clientX;         
        slideWrap.current.style.transition = 'none';
        slideWrap.current.style.left = `${dragEnd.current - dragStart.current}px` 
    }


    return (
        <section id="section1" className="section" ref={ref}>
            <div className="slide-container">
                <div className="slide-view">
                    <ul 
                        className="slide-wrap" 
                        ref={slideWrap}
                        onTransitionEnd={onTransitionEndEvent}
                        
                        onMouseDown={onMouseDownEvent}
                        onTouchStart={onTouchStartEvent}

                        onMouseUp={onMouseUpEvent}
                        onTouchEnd={onTouchEndEvent}

                        onMouseMove={onMouseMoveEvent}
                        onTouchMove={onTouchMoveEvent}
                    >
                    {
                        state.슬라이드.map((item)=>{
                            return(
                                <li className={item.클래스이름} key={item.id} data-key={item.id}>
                                    <img src={item.이미지} alt=""/>
                                    <div className="title">
                                        <div>
                                            <ul>
                                                <li><h3>{item.타이틀1}</h3></li>
                                                <li><h4>{item.타이틀2.split(' ')[0].trim()}<br/>{item.타이틀2.split(' ')[1].trim()}</h4></li>
                                                <li><p>{item.타이틀3.split(',')[0].trim()}<br/>{item.타이틀3.split(',')[1].trim()}</p></li>
                                                <li><a href='!#' onClick={(e)=>onClickA(e, null)}>{item.타이틀4}</a></li>
                                            </ul>
                                        </div>                                
                                    </div>                             
                                </li>
                            )
                        })
                      
                    }
                    </ul>
                </div>

                <div className="count-box prev-box">
                    <a href='!#' onClick={onClickPrev} className="prev-btn">03</a>
                </div>
                <div className="count-box next-box">
                    <a href='!#' onClick={onClickNext} className="next-btn">02</a>
                </div>
            </div>
            <div className="direct-box">
                <a href='!#'  onClick={(e)=>onClickA(e,'/main#section3')}><i className="bi bi-arrow-down-short"></i></a>
            </div>
        </section>
    )
});
export default Section1Component;