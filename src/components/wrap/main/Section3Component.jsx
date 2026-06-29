import React from "react";
import './scss/Section3Component.scss';
import {  useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { productAddAction } from "../../../store/viewProduct.js";
import { wishListAddAction } from "../../../store/wishList.js";
import { confirmModalAction } from "../../../store/confirmModal.js";
import useCustomA from "../custom/useCustomA.js";

const Section3Component = React.forwardRef((props, ref)=>{

    const {onClickA} = useCustomA();

    // 리액트 라우터 유즈네비게터() 훅 선언
    // 페이지 이동 구현 a to='/main' ....
    const navigate = useNavigate();


    // 디스패치 선언
    const dispatch = useDispatch();

    // 셀렉터 선언
    const 최근본상품 = useSelector((state) => state.viewProduct.최근본상품 );
    const 찜상품 = useSelector((state) => state.wishList.찜상품 );

    // 1. useState()
    //    자주변경되는 변수 설정은 state 외의 독립 변수로 useState() 훅을 설정한다.
    const [state, setStatge] = React.useState({
        타이틀1:"",
        타이틀2:"",
        상품: []
    })

    const [state2, setState2] = React.useState({
        최근본상품: []
    })

    const [state3, setState3] = React.useState({
        찜상품: []
    })


    // 2. useEffect()
    React.useEffect(()=>{
        const url='./data/main/section3/product.json';
        fetch(url, {method: 'GET'})
        .then((res)=>res.json())
        .then((data)=>{
            setStatge({
                타이틀1: data.타이틀1,
                타이틀2: data.타이틀2,     
                상품: data.상품
            })
        })
        .catch((err)=>{
            console.log( err )
        })

    }, [])


    // 리덕에서 최근본상품 가져오기 => 상태관리 변수에 일시 저장
    React.useEffect(()=>{
        setState2({
            ...state2,
            최근본상품: 최근본상품
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [최근본상품]);

    // 리덕에서 찜상품 가져오기 => 상태관리 변수에 일시 저장
    React.useEffect(()=>{
        setState3({
            ...state3,
            찜상품: 찜상품
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [찜상품]);


    // 현재 클릭한 상품정보 => 상세페이지
    // 최근본상품 추가
    const onClickProduct=(e, 상품정보)=>{ // {}
        e.preventDefault();
     
        let imsi = state2.최근본상품; // 최근본상품
        let isOn = false;

        // 리덕스 스토어 데이터
        state2.최근본상품.map((item)=>item.상품코드).includes(상품정보.상품코드) && (isOn = true);

        if(isOn===false){  // 중복 안된 경우
            imsi = [상품정보, ...imsi];            
            dispatch(productAddAction(imsi)); // 최근본상품
        }
       
        // 상세페이지 이동 
        // <a to='http://localhost:3000/sub05ProductDetail#section3?name=moonjong'>...</a>
        // <a href='http://localhost:3000/sub05ProductDetail#section3?name=moonjong'>...</a>
        //  http://localhost:3000/sub05ProductDetail#section3?name=moonjong
        // 해시                #section3
        // 패스네임            /sub05ProductDetail
        // 서치(쿼리스트링)     ?상품코드=상품정보.상품코드 => 한글깨짐 인코딩 encodeURIComponent() 함수 사용
        navigate(
            {
                hash:'#section1',                // => #section1
                pathname: '/sub05ProductDetail', // => /sub05ProductDetail
                search: encodeURIComponent(`?상품코드=${상품정보.상품코드}`)         //  => ?name=moonjong
            },             
            {
                state: 상품정보
            }
        ); // 지금 본 상품
     
    }


    // 위시리스트(WishList) 클릭 이벤트    
    const onClickWishlist=(e, 상품정보)=>{
        e.preventDefault();
                      
        let imsi = state3.찜상품; // 찜상품
        let isOn = false;

        // 리덕스 스토어 데이터
        state3.찜상품.map((item)=>item.상품코드).includes(상품정보.상품코드) && (isOn = true);

        if(isOn===false){
            imsi = [상품정보, ...imsi];
            dispatch( wishListAddAction(imsi) )
           
            const obj = { // payload  \n => New Line => 리턴 줄바꿈
                메시지: '선택한 상품이 위시리스트에\n등록되었습니다.',
                isOpen: true,  // 모달열기
                isYesNo: false  // 확인버튼 / 예 아니오
            }
            dispatch(confirmModalAction(obj));
        }
        else {
            const obj = { // payload
                메시지: '이미 위시리스트에 등록된\n상품입니다.',
                isOpen: true,  // 모달열기
                isYesNo: false  // 확인버튼
            }
            dispatch(confirmModalAction(obj));
        }
    }

    return (
        <section id="section3" className="section" ref={ref}>
            <div className="container">
                <div className="title">
                    <ul>
                        <li><i></i></li>
                        <li><h2>{state.타이틀1}</h2></li>
                        <li><p>{state.타이틀2.split(',')[0]}<br/>{state.타이틀2.split(',')[1]}</p></li>
                    </ul>
                </div>
                <div className="content">
                    <ul>
                    {
                        state.상품.map((item)=>                        
                            <li key={item.상품코드} data-key={item.상품코드}>
                                <div className="gap">
                                    <div className="img-box">
                                        <a href="!#" onClick={(e)=>onClickProduct(e, item)}>
                                            <img src={item.이미지1} alt="" />
                                            <img src={item.이미지2} alt="" />
                                        {
                                            item['할인율'] > 0 &&
                                            <em>-{Math.round(item['할인율']*100)}%</em>
                                        }
                                        </a>
                                        <div className="cart-box">
                                            <button>
                                                <span><i className={item['카트 아이콘1']}></i></span>
                                                <span>{item['카트 타이틀1']}</span>
                                            </button>
                                            <button>
                                                <span><i className={item['카트 아이콘2']}></i></span>
                                                <span>{item['카트 타이틀2']}</span>
                                            </button>
                                        </div>
                                        <div className={`wish-list${ 찜상품.map((item2)=>item2.상품코드).includes(item.상품코드) ? " on": ""}`}>
                                            <a href="!#" title="Wishlist" onClick={(e)=>onClickWishlist(e, item)}>
                                            {
                                                item.옵션 ?
                                                <i className="bi bi-heart-fill"></i>
                                                :
                                                <i className="bi bi-suit-heart"></i>                                                
                                            }
                                            </a>
                                        </div>
                                    </div>
                                    <div className="caption-box">
                                        <a href='!#' onClick={(e)=>onClickA(e, null)}>{item['캡션 타이틀1']}</a>
                                        <strong>
                                            {
                                                item['옵션']===true ? 
                                                (`￦${item['캡션 가격'][0].toLocaleString('ko-KR')} - ￦${item['캡션 가격'][1].toLocaleString('ko-KR')}`)
                                                :                                                 
                                                (
                                                    item['할인율'] > 0 ?  
                                                    <>
                                                        <s>￦{item['캡션 가격'].toLocaleString('ko-KR')}</s>&nbsp;&nbsp;&nbsp;
                                                        {`￦${Math.round(item['캡션 가격']*(1-item['할인율'])).toLocaleString('ko-KR')}`}
                                                    </>
                                                    : 
                                                    `￦${item['캡션 가격'].toLocaleString('ko-KR')}`
                                                )
                                            }
                                        </strong>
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
export default Section3Component;