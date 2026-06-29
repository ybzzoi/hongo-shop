import React from 'react';
import './scss/Sub16WishlistComponent.scss';
import { useDispatch, useSelector } from 'react-redux';
import { wishListAddAction } from '../../../../store/wishList';
import { cartAction } from '../../../../store/cart.js';
import useCustomA from '../../custom/useCustomA.js';


export default function Sub16WishlistComponent(props) {

    const {onClickA} = useCustomA();

    const 찜상품 = useSelector((state)=>state.wishList.찜상품);  // 리덕스 데이터 가져오기
    const 장바구니 = useSelector((state)=>state.cart.장바구니);  // 리덕스 데이터 가져오기
    const dispatch = useDispatch();

    const [state, setState] = React.useState({
        찜상품: [],   // 위시리스트
        체크상품: []
    });
    
    const [state2, setState2] = React.useState({
        장바구니: []  
    });



    // 로딩시 / 새로고침 시 데이터 가져오기
    // 최상위 컴포넌트에서 로컬데이터 가져와서 리덕스 스통어 저장 했기 때문에
    // 리덕스에서 직접 가져다 사용한다.
    React.useEffect(()=>{        
        setState({
            ...state,
            찜상품: 찜상품  // 리덕스에서 직접 가져다 사용한다
        })        
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[찜상품]);  // 리덕스에서 데이터 가져오면 동작

    React.useEffect(()=>{        
        setState2({
            ...state2,
            장바구니: 장바구니  // 리덕스에서 직접 가져다 사용한다
        })        
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[장바구니]);  // 리덕스에서 데이터 가져오면 동작



    // 개별 체크 이벤트
    // 체크항목만을 상태관리변수에 저장한다.
    // 상품코드만 누적 추가 저장한다.
    // 체크 하면 추가
    // 체크 해제하면 삭제
    // map() 함수는 데이터 수정(변경)시 사용
    // filter() 함수는 데이터 조건에 제외(삭제)되는 출력시 사용
    // filter() 함수는 데이터 조건에 맞는 출력시 사용
    const onChangeCheckEvent=(e, 상품코드)=>{
        let 체크상품 = state.체크상품;
        if(e.target.checked===true){  // 체크되면 상품코드가  추가되고
            체크상품 = [...체크상품, 상품코드]
        }
        else{ // 체크해제 되면 선택한 상품코드만 제외하고 나머지 모든 상품코드 재배열 반환다.
            체크상품 = 체크상품.filter((체크상품코드)=>체크상품코드!==상품코드)  // 배열 반환
        }
        console.log( 체크상품 );

        setState({
            ...state,
            체크상품: 체크상품
        })

    }

    // 모두체크 이벤트
    const onChangeAllCheck=(e)=>{
        if(e.target.checked){
            // 체크되면
            setState({
                ...state, // 찜상품은 그대로 두고 체크상품만 변경해라
                체크상품: state.찜상품.map((item)=> item.상품코드)   // 위시리스트모든상품코드 저장  
            })
        }
        else{
            // 체크헤제되면
            setState({
                ...state, // 찜상품은 그대로 두고 체크상품만 변경해라
                체크상품: []   // 모두 비우기
            })
        }
    }



    // 개별 삭제  ×
    const onClickProductDelBtn=(e, 상품코드)=>{
        e.preventDefault();

        // 현재 상품코드를 제외한 찜상품을 출력
        let res = state.찜상품.filter((item)=> item.상품코드 !== 상품코드 );
        setState({
            ...state,
            찜상품: res
        })
        dispatch(wishListAddAction( res ))  // 리덕스 스토어
    }

    // 모두 비우기  []
    const onClickEmptyDelete=(e)=>{
        e.preventDefault();
        setState({
            ...state,
            찜상품: []   // 비우기 빈배열을 이용
        })
        dispatch(wishListAddAction( [] ))  // 리덕스 스토어
    }

    // 선택삭제 => 체크상품에 들어있는 체크 상품만 삭제
    const onClickRemoveSelect=(e)=>{
        e.preventDefault();
        let res = state.찜상품.filter((item)=>!state.체크상품.includes(item.상품코드))
        setState({
            ...state,
            찜상품:  res
        })
        dispatch(wishListAddAction(res))  // 리덕스 스토어
    }


    // [ADD TO CART] 버튼 클릭 이벤트
    const onClickAddTocart=(e, 상품)=>{  // 1개상품 {........}
        e.preventDefault();

        // 1. 상태변수의 장바구니 배열 가져오기 
        let 장바구니 = state2.장바구니; 

        /// 중복체크 ///////////////////////////////////////////////////////////////////////////////////////////////
        // 2. 중복된 상품(상품코드가 일치한 상품)을 검색
        let check = false;  // 중복이 안된 상품 논리 변수
       
        // 2-1 조건부 연산자(2항 연산자) 택일
        장바구니.map((item)=>item.상품코드).includes(상품.상품코드) && (check=true) // && 기호다음은 하나로 묶는다.()

        // 2-2 3항 연산자 사용 택일
        // 장바구니.map((item)=>item.상품코드).includes(상품.상품코드) ? (check=true) : (check=false)  // && 기호다음은 하나로 묶는다.()

        // 2-3 if문 사용 택일
        /*
        if(장바구니.map((item)=>item.상품코드).includes(상품.상품코드)){
            check=true
        }
        else{
            check=false
        }
        */
        /// 중복체크 ///////////////////////////////////////////////////////////////////////////////////////////////

        /// 수량증가 & 항목추가 /////////////////////////////////////////////////////////////////////////////////////
        if(check===true){ // 3. 중복된 상품(상품코드가 일치한 상품)은 수량을 증가 계산 구현            
            장바구니 = 장바구니.map((item)=>item.상품코드===상품.상품코드 ? {...item, 수량: item.수량+1} : {...item}  )
        }
        else{             // 4. 중복된 상품(상품코드가 일치한 상품)이 안닌 상품은 장바구니에 상품을 추가(누적)한다.
            장바구니 = [...장바구니, 상품]  // 빈배열에 1개의 상품추가
        }
        // console.log( 장바구니 )
       


        // 위시리스트(찜상품)에서 현재 [ADD TO CART]버튼 클릭 해서 추가한 상품은 삭제 구현 한다.
        // [배열] 항목 계산, 수정, 추가... map() 사용
        // [배열] 항목 삭제, 조건에 맞는 상품만 필터 출력 ... filter() 사용
        let 찜상품 = state.찜상품;
        
        const 위시리스트 = 찜상품.filter((item)=>item.상품코드!==상품.상품코드); // 현재 상품만 제외 재배열 => 삭제


        // 상태변수에 누적 저장된다.
        setState({
            ...state,
            찜상품: 위시리스트
        })

        setState2({
            ...state2,
            장바구니: 장바구니
        })
        /// 수량증가 & 항목추가 /////////////////////////////////////////////////////////////////////////////////////


        // 리덕스 => 위시리스트(찜상품) 리듀서(Reducer) 디스패치
        dispatch(wishListAddAction(위시리스트));

        // 리덕스 => 장바구니 리듀서(Reducer) 디스패치
        dispatch(cartAction(장바구니));

    }




    return (
        <main id="sub16WishlistComponent" className="sub">
            <div className="container">
                <div className="top-title">
                    <div className="title-container">
                        <h2>Wishlist</h2>
                        <span>
                            <a href='!#' onClick={(e)=>onClickA(e, '/')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                            <i className="bi bi-chevron-right"></i>
                            <em>Wishlist</em>
                        </span>

                    </div>
                </div>
                <div className="content">
                    <div className="head-box">
                        <ul className='column-box'>
                            <li className="col col1">
                                <input 
                                    type="checkbox" 
                                    name="allCheck" 
                                    id="allCheck" 
                                    checked={state.찜상품.length >= 1 && (state.체크상품.length===state.찜상품.length) }
                                    onChange={onChangeAllCheck}
                                />
                            </li>
                            <li className="col col2">
                                &nbsp;
                            </li>
                            <li className="col col3">
                                <h3>상품명</h3>
                            </li>
                            <li className="col col4">
                                <h3>상품가격</h3>
                            </li>
                            <li className="col col5">
                                <h3>재고현황</h3>
                            </li>
                            <li className="col col6">
                                &nbsp;
                            </li>
                            <li className="col col7">
                                &nbsp;
                            </li>
                        </ul>
                    </div>
                    <div className="list-box">
                    {
                        state.찜상품.length >= 1 ?
                            <ul>
                            {
                                state.찜상품.map((item, idx)=>
                                    <li key={item.상품코드}  data-key={item.상품코드}>
                                        <ul className='column-box'>
                                            
                                            <li className="col col1">
                                                <input 
                                                    type="checkbox" 
                                                    name={`check${idx+1}`}
                                                    id={`check${idx+1}`} 
                                                    value={item.상품코드}                                               
                                                    onChange={(e)=>onChangeCheckEvent(e, item.상품코드)}
                                                    checked={state.체크상품.includes(item.상품코드)}
                                                />
                                            </li>
                                            <li className="col col2">
                                                <a href='!#' onClick={(e)=>onClickA(e, '/sub05ProductDetail', {state: item} )} >
                                                    <img src={item.이미지1} alt="" />
                                                </a>
                                            </li>
                                            <li className="col col3">
                                                <h4><a href='!#' onClick={(e)=>onClickA(e, '/sub05ProductDetail', {state: item} )}>{item['캡션 타이틀1']}</a></h4>
                                            </li>
                                            <li className="col col4">
                                                {
                                                    item['옵션']===true ?
                                                    <em>{item['정가'][0]} - {item['정가'][1]}</em>
                                                    :
                                                    <em>{Math.round(item['정가']*(1-item['할인율']))}</em>
                                                }
                                            </li>
                                            <li className="col col5">
                                                <strong>재고있음</strong>
                                            </li>
                                            <li className="col col6">
                                                <button onClick={(e)=>onClickAddTocart(e, item)}>Add to cart</button>
                                            </li>
                                            <li className="col col7">
                                                <a 
                                                    href='!#' 
                                                    className='product-del-btn'
                                                    onClick={(e)=>onClickProductDelBtn(e, item.상품코드)}
                                                ><i className="bi bi-x-lg"></i></a>
                                            </li>
                                        </ul>                                
                                    </li>
                                )
                            }
                            </ul>
                        :
                            <h3 className='empty'>위시리스트에 담긴 상품이 없습니다</h3>
                    }

                    </div>
                    <div className="foot-box">
                        <button onClick={onClickRemoveSelect}>REMOVE</button>
                        <button onClick={onClickEmptyDelete}>EMPTY WISHLIST</button>
                    </div>
                </div>
            </div>
        </main>
    );
}