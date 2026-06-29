import React from "react";
import './scss/Sub05ProductDetail.scss';
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { wishListAddAction } from "../../../../store/wishList";
import { confirmModalAction } from "../../../../store/confirmModal";
import { cartAction } from "../../../../store/cart";
import useCustomA from "../../custom/useCustomA";

export default function Sub05ProductDetail(){

    const {onClickA} = useCustomA();

    const dispatch = useDispatch();

    // 리덕스 스토어에서 위시리스트(찜상품) 가져오기
    const 찜상품 = useSelector((state)=>state.wishList.찜상품);
    const 장바구니 = useSelector((state)=>state.cart.장바구니);


    // 유즈로케이션 훅 선언
    // 네비게이트에서 보내온 데이터 받기
    const location = useLocation();

    const [state, setState] = React.useState({
        상품: {}
    });
    
    const [state2, setState2] = React.useState({
        찜상품: []
    });

    const [state3, setState3] = React.useState({
        장바구니: []
    });

    React.useEffect(()=>{
        setState2({
            ...state2,
            찜상품: 찜상품
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [찜상품]);

    React.useEffect(()=>{
        setState3({
            ...state3,
            장바구니: 장바구니
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [장바구니]);


    React.useEffect(()=>{
        setState({
            ...state,
            상품: location.state
        })       

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.state])




    // 온체인지 이벤트
    const onChangeNumber=(e)=>{
        const regExp = /[^0-9]/g;   // 숫자가 아닌 정규표현식  [a-zA-Z] 영문대소문자
        const 수량 = e.target.value.replace(regExp, ''); // 숫자가 아니면 삭제

        let 상품 = state.상품;

        상품 = {...상품, 수량: Number(수량) >= 상품.재고수량 ? 상품.재고수량 :  Number(수량) }

        setState({
            ...state,
            상품: 상품
        })
    }

    // 증가 버튼 클릭 이벤트
    const onClickIncrement=(e)=>{
        e.preventDefault();

        let 상품 = state.상품;

        상품 = {...상품, 수량: (상품.수량+1) >= 상품.재고수량 ? 상품.재고수량 :  (상품.수량+1) }

        setState({
            ...state,
            상품: 상품
        })
    }

    // 감소 버튼 클릭 이벤트
    const onClickDecrement=(e)=>{
        e.preventDefault();
        let 상품 = state.상품;

        상품 = {...상품, 수량: (상품.수량-1) <= 0 ? 0 :  (상품.수량-1) }

        setState({
            ...state,
            상품: 상품
        })
    }

    // 상세페이지 => 현재 상품을 위시리스트에 추가 
    // 단, 중복되는 상품은 추가 안함
    const onClickAddToWishlist=(e)=>{
        e.preventDefault();

        // 1. 리덕스 스토어 위시리스트에 데이터 가져오기
        // 2. 상태관리에 찜상품 저장하기
        // 3. 현재 상세페이지 상품코드와 중복체크
        // 4. 중복안된 상품이면 위시리스트에 추가하기        
        // 5. 디덕스 스토어 위시리스트에 데이터 보내기 저장
        // 6. 컨펌모달 구현하기
        let 위시리스트 = state2.찜상품;
        let isOn = false;

        위시리스트.map((item)=>item.상품코드).includes(state.상품.상품코드) && (isOn = true)

        if(isOn === false){
            위시리스트 = [state.상품 ,...위시리스트]
            dispatch(wishListAddAction(위시리스트));

            // 컨펌모달 구현
            const obj = {
                메시지: '현재 상품이 위시리스트에\n등록 되었습니다.',
                isOpen: true,  // 모달 열기, 닫기
                isYesNo: false // 확인 버튼 1개
            }
            dispatch(confirmModalAction(obj))
           
        }
        else{  // 중복된 상품
            // 컨펌모달 구현
            const obj = {
                메시지: '이 상품은 이미 위시리스트에\n등록된 상품입니다.',
                isOpen: true,  // 모달 열기, 닫기
                isYesNo: false // 확인 버튼 1개
            }
            dispatch(confirmModalAction(obj))
        }
    }


    // 장바구니 
    const onClickAddToCart=(e)=>{
        e.preventDefault();
        // 1. 리덕스 스토어 장바구니 데이터 가져오기
        // 2. 상태관리에 장바구니 저장하기
        // 3. 현재 상세페이지 상품코드와 중복체크
        // 4. 중복안된 상품이면 장바구니에 추가하기        
        // 5. 중복된 상품은 수량을 1증가 하여 장바구니 데이터 업데이트 한다.
        // 5. 리덕스 스토어 장바구니에 데이터 보내기 저장
        // 6. 컨펌모달 구현하기
        let isOn = false;
        let cart = state3.장바구니;
        
        cart.map((item)=>item.상품코드).includes(state.상품.상품코드) && (isOn = true)
        
        if(isOn === false){
            cart = [state.상품, ...cart]    
             // 컨펌모달 구현
            const obj = {
                메시지: '현재 상품이 장바구니에\n등록 되었습니다.',
                isOpen: true,  // 모달 열기, 닫기
                isYesNo: false // 확인 버튼 1개
            }
            dispatch(confirmModalAction(obj))       
        }
        else{
            cart = cart.map((item)=>item.상품코드===state.상품.상품코드 ? {...item, 수량: (item.수량 + state.상품.수량) } : {...item} )           
             // 컨펌모달 구현
            const obj = {
                메시지: '이미 등록된 장바니구에\n수량이 업데이트 되었습니다.',
                isOpen: true,  // 모달 열기, 닫기
                isYesNo: false // 확인 버튼 1개
            }
            dispatch(confirmModalAction(obj))
        }
        dispatch(cartAction(cart));

    }

    return(
        <main id="sub05ProductDetail" className="sub">
            <section id="section1">
                <div className="container">
                    <div className="title hide">
                        <h2>상세페이지</h2>
                    </div>
                    <div className="content">
                        <div className="left">
                            <div className="col1">
                                <ul>
                                { 
                                    Object.keys(state.상품).length > 0 &&
                                    state.상품.썸네일.map((item)=>
                                        <li key={item}  data-key={item}>
                                            <div className="gap">
                                                <a href="!#" onClick={(e)=>onClickA(e, null)}>
                                                    <img src={item} alt="" />
                                                </a>
                                            </div>
                                        </li>
                                    )
                                }
                                </ul>
                            </div>
                            <div className="col2">
                                <img src={state.상품.이미지1} alt="" />
                            </div>
                        </div>
                        <div className="right">
                            <div className="navigation">
                                
                                <a href='!#' onClick={(e)=>onClickA(e, '/')}>Home</a>
                                <i className="bi bi-chevron-right"></i>                                
                                <a href='!#' onClick={(e)=>onClickA(e, null)}>Study set</a>
                                <i className="bi bi-chevron-right"></i>
                                <span>Traveller Shirt</span>
                            </div>
                            <div className="contents">
                                <ul>
                                    <li>

                                        <div className="left">
                                            <h2>{state.상품['캡션 타이틀1']}</h2>
                                            <h3>{state.상품['정가']??0}</h3>
                                        </div>

                                        <div className="right">
                                            <h4>{state.상품['상품코드']}</h4>
                                        </div>
                                        
                                    </li>
                                    <li>
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the standard dummy text. Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                        </p>
                                    </li>
                                    <li>
                                        <div className="row1">
                                            <div className="number-box">
                                                <input 
                                                    type="text" 
                                                    id="number"
                                                    name="number"
                                                    value={state.상품['수량']??0}
                                                    onChange={onChangeNumber}
                                                />
                                                <button onClick={onClickIncrement}>+</button>
                                                <button onClick={onClickDecrement}>-</button>                                                
                                            </div>
                                            <button
                                                onClick={onClickAddToCart}
                                            >Add to cart</button>
                                        </div>
                                        <div className="row2">
                                            <a 
                                                href="!#" 
                                                onClick={onClickAddToWishlist}
                                            >
                                            {
                                                // 위시리스트배열에  현재상품 상푸코드가 포함 되어 있냐?
                                                state2.찜상품.map((item)=>item.상품코드).includes(state.상품.상품코드)
                                                ? (<i className="bi bi-heart-fill"></i>)
                                                : (<i className="bi bi-heart"></i>)
                                            }
                                                &nbsp;&nbsp;
                                                <span>Add to Wishlist</span>
                                            </a>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="left">
                                            <p>
                                                Categories: Jacket collection, Modern design, Recent products, Runway bulb, Study set, Summer collection, Table design, Winter western, Women accessoriesTag: Polyester   Brand: Locationer
                                            </p>
                                        </div>   
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
           

        </main>
    )
}