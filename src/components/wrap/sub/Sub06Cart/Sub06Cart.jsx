import React from "react";
import './scss/Sub06Cart.scss';
import { useDispatch, useSelector } from "react-redux";
import { cartAction } from "../../../../store/cart";
import { confirmModalAction, confirmModalYesNoAction } from "../../../../store/confirmModal";
import useCustomA from "../../custom/useCustomA";

export default function Sub06Cart(){
    
    const {onClickA} = useCustomA();
    const dispatch = useDispatch();
    const cart = useSelector((state)=> state.cart)
    const isYes = useSelector((state)=> state.confirmModal.isYes)

    const [state, setState] = React.useState({
        장바구니: [],
        상품금액합계:0, 
        할인금액합계:0, 
        배송비:0, 
        결재예정금액:0
    });

    // 삭제구분 : 개별삭제, 전체삭제, 업데이트   
    const [삭제, set삭제] = React.useState('')

    // 개별삭제 : 상품정보 기억 
    const [삭제상품, set삭제상품] = React.useState({}); 

    React.useEffect(()=>{
        setState({
            ...state,
            장바구니: cart.장바구니,
            상품금액합계:cart.상품금액합계, 
            할인금액합계:cart.할인금액합계, 
            배송비:cart.배송비, 
            결재예정금액:cart.결재예정금액
        })            
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cart])

    // 수량 증가
    const onClickIncrement=(e, 상품)=>{
        e.preventDefault();
        let 장바구니 = state.장바구니;
        
        장바구니 = 장바구니.map((item)=>
                item.상품코드===상품.상품코드 ? 
                {
                    ...item, 
                    수량: (item.수량+1) >= item.재고수량 ? item.재고수량 : (item.수량+1)
                } 
                : 
                {
                    ...item
                }
        );

        dispatch(cartAction(장바구니))
    }

    // 수량 감소
    const onClickDecrement=(e, 상품)=>{
        e.preventDefault();
        let 장바구니 = state.장바구니;
        
        장바구니 = 장바구니.map((item)=>
            item.상품코드===상품.상품코드 ? 
            {
                ...item, 
                수량: (item.수량-1)<=0 ? 0 : (item.수량-1) 
            } 
            : 
            {
                ...item
            }
        );
        
        dispatch(cartAction(장바구니))
    }

    // 입력상자 => 키 입력 값
    const onChangeNumber=(e, 상품)=>{
        let regExp = /[^0-9]/g; // 정규표현식 숫자 아닌것(^ 삿갓 설컴플렉스 Not)    [0-9]  숫자(Digit) /d   
        //  e.target.value => 문자형 숫가 입력된다.
        //  숫자 아니면 입력되면 => 자동삭제 구현(치환 replace(정규표현식, ''))
        let 수량 = e.target.value.replace(regExp, '');  // 문자열 숫자 => String() 자료형 Number(문자형숫자) 숫자형 강제 형변환

        let 장바구니 = state.장바구니;
        장바구니 = 장바구니.map((item)=>
            item.상품코드===상품.상품코드 ? 
            {
                ...item, 
                수량: Number(수량)>=item.재고수량 ? item.재고수량 : Number(수량) 
            } 
            : 
            {
                ...item
            }
        );

        dispatch(cartAction(장바구니))
    }

    // 1. 개별삭제    
    const onClickProductDelBtn=(e, 상품)=>{
        e.preventDefault();
        const obj = {
            메시지: '정말로 삭제 하겠습니까?',
            isOpen: true,  // 모달 열기
            isYesNo: true, // 예 / 아니오 버튼
        }
        dispatch(confirmModalAction(obj))
       
        // 삭제수분 : 개별삭제, 전체삭제, 업데이트
        set삭제('개별삭제');
        // 삭제할 상품 정보 {} => 리덕스에서 응답 받고 삭제 해야 하기에 정보를 저장함.
        set삭제상품(상품) // 삭제할 상품정보 기억 상태변수

    }

    // 2. 전체삭제        
    const onClickEmptycart=(e)=>{
        e.preventDefault();

        // 컨펌모달 호출
        const obj = {
            메시지: '정말로 삭제 하겠습니까?',
            isOpen: true,  // 모달 열기
            isYesNo: true, // 예 / 아니오 버튼
        }
        dispatch(confirmModalAction(obj))
        
        // 삭제수분 : 개별삭제, 전체삭제, 업데이트
        set삭제('전체삭제');

    }

    // 3.업데이트
    const onClickUpdatecart=(e)=>{
        e.preventDefault();
        
        // 컨펌모달 호출
        const obj = {
            메시지: '정말로 삭제 하겠습니까?',
            isOpen: true,  // 모달 열기
            isYesNo: true, // 예 / 아니오 버튼
        }
        dispatch(confirmModalAction(obj))

        // 삭제수분 : 개별삭제, 전체삭제, 업데이트
        set삭제('업데이트');
    }


    // 예, 아니오 응답을 기다른 이펙트 이벤트
    React.useEffect(()=>{

        if(isYes){ // 예

            if(삭제==='개별삭제'){
                let 장바구니 = state.장바구니;
                장바구니 = 장바구니.filter((item)=>item.상품코드!==삭제상품.상품코드)
                dispatch(cartAction(장바구니))                
            }
            else if(삭제==='전체삭제'){
                dispatch(cartAction([]));
            }
            else if(삭제==='업데이트'){
                let 장바구니 = state.장바구니;
                장바구니 = 장바구니.filter((item)=>item.수량 > 0);
                dispatch(cartAction(장바구니));
            }   
            set삭제(''); // 초기화 
            dispatch(confirmModalYesNoAction(false)) // 초기화 
        }
        else{ // 아니오
            set삭제(''); // 초기화 
            dispatch(confirmModalYesNoAction(false)) // 초기화 
            return; 
        }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isYes]); // 리덕스 예 아니오 리듀서 응답이 오면 구현




    return(
        <main id="sub06Cart" className="sub">
            <section id="section1">
                <div className="container">
                <div className="top-title">
                    <div className="title-container">
                            <h2>장바구니</h2>
                            <span>
                                <a href='!#' onClick={(e)=>onClickA(e, '/')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                                <i className="bi bi-chevron-right"></i>
                                <em>장바구니</em>
                            </span>
                        </div>
                    </div>
                    <div className="content">
                        <div className="left">
                            <div className="header">
                                <ul className="column">
                                    <li className="col col1">&nbsp;</li>
                                    <li className="col col2">&nbsp;</li>
                                    <li className="col col3"><h2>상품명</h2></li>
                                    <li className="col col4"><h2>가격</h2></li>
                                    <li className="col col5"><h2>수량</h2></li>
                                    <li className="col col6"><h2>합계</h2></li>
                                </ul>
                            </div>
                            <div className="main">
                            {
                                state.장바구니.length >= 1 ?
                                    <ul className="cart-list">
                                    {
                                        state.장바구니.map((item, idx)=>
                                            <li className={`row row${idx+1}`} key={item.상품코드}  data-key={item.상품코드}>
                                                <ul className="column">
                                                    <li className="col col1">
                                                        <a 
                                                            href='!#' 
                                                            className='product-del-btn'  
                                                            onClick={(e)=>onClickProductDelBtn(e, item)}
                                                        >
                                                            <i className="bi bi-x-lg"></i>
                                                        </a>                                                
                                                    </li>
                                                    <li className="col col2">
                                                            <a href='!#' onClick={(e)=>onClickA(e, '/sub05ProductDetail', {state: item})}>
                                                                <img src={item.이미지1} alt="" />
                                                            </a>                                                
                                                    </li>
                                                    <li className="col col3">
                                                        <h4>
                                                            <a href='!#' onClick={(e)=>onClickA(e, '/sub05ProductDetail', {state: item})}>
                                                                {item['캡션 타이틀1']}
                                                            </a>
                                                        </h4>
                                                    </li>
                                                    <li className="col col4">
                                                        {                                                       
                                                            <em>{item.판매가.toLocaleString('ko-KR')}</em>
                                                        }
                                                    </li>
                                                    <li className="col col5">
                                                        <div className="number-box">
                                                            <input 
                                                                type="text" 
                                                                id={`number${idx+1}`} 
                                                                name={`number${idx+1}`} 
                                                                value={item.수량}  
                                                                onChange={(e)=>onChangeNumber(e, item)}
                                                            />
                                                            <button onClick={(e)=>onClickIncrement(e, item)}>+</button>
                                                            <button onClick={(e)=>onClickDecrement(e, item)}>-</button>
                                                        </div>
                                                    </li>
                                                    <li className="col col6">
                                                        <h3>
                                                            {                                                           
                                                                <em>{item.합계금액.toLocaleString('ko-KR')}</em> 
                                                            }
                                                        </h3>
                                                    </li>
                                                </ul>
                                            </li>
                                        )
                                    }
                                    </ul>
                                :
                                    <h3 className='empty'>장바구니에 담긴 상품이 없습니다</h3>
                            }

                            </div>
                            <div className="footer">
                                    <button onClick={onClickEmptycart}><i className="bi bi-trash3"></i> <span>장바구니 비우기</span></button>
                                    <button  onClick={onClickUpdatecart}><i className="bi bi-arrow-clockwise"></i> <span>장바구니 업데이트</span></button>
                            </div>
                        </div>
                        <div className="right">
                            <div className="title-box">
                                <h2>결재금액</h2>
                            </div>
                            <div className="contents-box">
                                <ul>
                                    <li>
                                        <div className="col1">
                                            <h3>상품금액</h3>
                                        </div>
                                        <div className="col2">
                                            <h4>{(state.상품금액합계).toLocaleString('ko-KR')}원</h4>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="col1">
                                            <h3>상품할인금액</h3>
                                        </div>
                                        <div className="col2">
                                            <h4>{(state.할인금액합계).toLocaleString('ko-KR')}원</h4>
                                            <p>로그인 후 할인 금액 적용</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="col1">
                                            <h3>배송비</h3>
                                        </div>
                                        <div className="col2">
                                            <h4>{(state.배송비).toLocaleString('ko-KR')}원</h4>                                            
                                        </div>
                                    </li>
                                    <li>
                                        <div className="col1">
                                            <h3>결재예정금액</h3>
                                        </div>
                                        <div className="col2">
                                            <h4>{(state.결재예정금액).toLocaleString('ko-KR')}원</h4>  
                                            <p>쿠폰/적립금은 주문서에서 사용 가능합니다</p>                                          
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="button-box">
                                <button>주문하기</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}