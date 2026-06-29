import React from "react";
import './scss/Section6Component.scss';
import useCustomA from "../custom/useCustomA";

const Section6Component = React.forwardRef((props, ref)=>{

    const {onClickA} = useCustomA();


    React.useEffect(()=>{

        const seconds = document.querySelector('.seconds'); // 초 선택자
        const minutes = document.querySelector('.minutes'); // 분 선택자
        const hours = document.querySelector('.hours');     // 시 선택자
        const days = document.querySelector('.days');       // 일 선택자
        // 데이트 100일 기념일
        let   시작시간 = new Date('2025-05-31 18:00:00');
        const 세일기간 = 100;
        시작시간.setDate(시작시간.getDate() + 세일기간);
        // 시작시간.setHours(시작시간.getHours() + 세일기간);

        setInterval(()=>{
            const 남은시간 = 시작시간 - new Date()

            // 초 
            let 초 = Math.floor(남은시간/(1000)) % 60;       // 초 나머지
            let 분 = Math.floor(남은시간/(1000*60)) % 60;    // 분 나머지
            let 시 = Math.floor(남은시간/(1000*60*60)) % 24; // 시 나머지
            let 일 = Math.floor(남은시간/(1000*60*60*24));   // 일 계산

            seconds.textContent = String(초).padStart(2, '0');  //padEnd(2, '0')
            minutes.textContent = String(분).padStart(2, '0');
            hours.textContent   = String(시).padStart(2, '0');
            days.textContent    = String(일).padStart(3, '0');
            
        },1000)


    },[]);


    return (
        <section id="section6" className="section" ref={ref}>
            <div className="container">
                <div className="content">
                    <ul>
                        <li><h2>We offer a hot deal offer every festival</h2></li>
                        <li><h3>Deal of the day!</h3></li>
                        <li>
                            <ul>
                                <li>
                                    <span className="days">142</span>
                                    <strong>days</strong>
                                </li>
                                <li className="icon">
                                    <i>:</i>
                                </li>
                                <li>
                                    <span className="hours">08</span>
                                    <strong>hours</strong>
                                </li>
                                <li className="icon icon-hide">
                                    <i>:</i>
                                </li>
                                <li>
                                    <span className="minutes">35</span>
                                    <strong>minutes</strong>
                                </li>
                                <li className="icon">
                                    <i>:</i>
                                </li>
                                <li>
                                    <span className="seconds">15</span>
                                    <strong>seconds</strong>
                                </li>
                            </ul>                       
                        </li>
                        <li>
                            <a href='!#' onClick={(e)=>onClickA(e, null)}>SHOP COLLECTION</a>
                        </li>
                    </ul>
                </div> 
            </div>
        </section>
    )
})
export default Section6Component;