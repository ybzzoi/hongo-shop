import React from "react";
import './scss/Section7Component.scss';

const Section7Component = React.forwardRef((props, ref)=>{

    // 1.
    const [state,setState] = React.useState({
        섹션7: []
    })

    
    // 2.
    React.useEffect(()=>{
        fetch(
            './data/main/section7/section7.json',
            {method: 'GET'}
        )
        .then((res)=>res.json())
        .then((data)=>{
            setState({
                섹션7: data.섹션7
            })
        })
        .catch((err)=>{
            console.log(err)
        })

    }, []);

    return (
        <section id="section7" className="section" ref={ref}>
            <div className="container">
                <div className="title hide"><h2>section7</h2></div>
                <div className="content">
                    <ul>
                    {
                        state.섹션7.map((item)=>
                            <li key={item.id} data-key={item.id}>
                                <div className="gap">
                                    <i className={item.아이콘}></i>
                                    <span>{item.캡션}</span>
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
export default Section7Component;