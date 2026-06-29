import React from "react";
import './scss/Section2Component.scss';
import useCustomA from "../custom/useCustomA";

const Section2Component = React.forwardRef((props, ref)=>{

    const {onClickA} = useCustomA();

    // 1. 상태변수 유즈스테트 훅
    const [state, setState] = React.useState({
        갤러리: []
    })

    // 2. 로딩시 실행 유즈이펙트 훅, 의존성 배열 []
    React.useEffect(()=>{

        const url ='./data/main/section2/gallery.json';
        fetch(url, {method:'GET'})
        .then((res)=>res.json())
        .then((data)=>{
            setState({
                갤러리: data.갤러리
            })
        })
        .catch((err)=>{
            console.log( err )
        });

    }, [])

    // 3. 탬플릿트 JSX 반복문 바인딩


    return(
        <section id="section2" className="section" ref={ref}>
            <div className="container">
                <div className="content">
                    <ul className="grid-table">
                    {
                        state.갤러리.map((item, idx)=>
                            <li className={`col col${idx+1}`} key={item.id} data-key={item.id}>
                                <div className="gap">
                                    <img src={item.이미지} alt=""/>
                                {                                   
                                    (item.타이틀1 !=='' && item.타이틀2 !=='')  &&  // 2개모두 값이 있으면 출력                                     
                                    <div className="title">
                                        <ul className={`col${idx+1}-ul`}>
                                            <li><h2>{item.타이틀1.split(' ')[0]}<br/>{item.타이틀1.split(' ')[1]}</h2></li>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>{item.타이틀2}</a></li>
                                        </ul>
                                    </div>
                                }
                                </div>
                            </li>
                        )
                    }
                    </ul>
                </div>
            </div>
        </section>
    )
});

export default Section2Component;