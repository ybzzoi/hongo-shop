import React from "react";
import './scss/Section5Component.scss';
import useCustomA from "../custom/useCustomA";

const Section5Component = React.forwardRef((props, ref)=>{

    const {onClickA} = useCustomA();

    // 1. 리액트.useState() 훅 => 리액트 모든 변수 관리 
    //    => Statement(상태관리 변수 state 변수, setState 함수[state 변수를 변경하는 함수]) 관리
    const [state, setState] = React.useState({
        블로그: {
            타이틀1:'',
            타이틀2:'',
            컨텐트: []
        }
    });



    // 2. 리액트.useEffect() 훅 => 로딩시 
    //    => 웹 API: Fetch API(외부데이터: 모델 Model 데이터)
    //    => 상태관리 세터함수(setState()))에 저장을 해준다.
    React.useEffect(()=>{
        const url ='./data/main/section5/blogs.json'
        fetch(url, {method: 'GET'})
        .then((res)=>res.json())
        .then((data)=>{
            setState({
                블로그: {
                    타이틀1: data.블로그.타이틀1,
                    타이틀2: data.블로그.타이틀2,
                    컨텐트: data.블로그.컨텐트   //  []
                }
            })
        })
        .catch();

    }, []); // 의존성 빈배열: 1회 실행

    // let arr = ['사과','딸기','바나나'] 
    // arr = [];  // 빈배열


    // 3. 상태관리 state 에 외부데이터가 저장되면
    //    JSX 탬플릿트에 state 변수 값을 바인딩 한다. => 브라우저에 화면이 그려진다.(마운트)


    return (
        <section id="section5" className="section" ref={ref}>
            <div className="container">
                <div className="title">
                    <ul>
                        <li><i></i></li>
                        <li><h2>{state.블로그.타이틀1}</h2></li>
                        <li><p>{state.블로그.타이틀2.split(',')[0]}<br />{state.블로그.타이틀2.split(',')[1]}</p></li>
                    </ul>
                </div>
                <div className="content">
                    <ul>
                    {
                        state.블로그.컨텐트.map((item)=>                        
                            <li key={item.id} data-key={item.id}>
                                <div className="gap">
                                    <a href='!#' onClick={(e)=>onClickA(e, null)} className="img-box">
                                        <img src={item.이미지} alt="" />
                                    </a>
                                    <div className="caption-box">
                                        <ul>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>{item.캡션1}</a></li>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>{item.캡션2.split(',')[0]}<br />{item.캡션2.split(',')[1]}</a></li>
                                            <li>
                                                <span>{item.캡션3}</span>
                                                <i>|</i>
                                                <span>{item.캡션4.split(',')[0]} <a href='!#' onClick={(e)=>onClickA(e, null)}>{item.캡션4.split(',')[1]}</a></span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </li>
                        )
                    }
                    </ul>
                </div>
            </div>
        </section>
    )
})
export default Section5Component;