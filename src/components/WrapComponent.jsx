import React from "react";
import HeaderComponent from "./wrap/HeaderComponent.jsx";
import MainComponent from "./wrap/MainComponent.jsx";
import FooterComponent from "./wrap/FooterComponent.jsx";
import './scss/WrapComponent.scss';

import Sub01NewProducts from "./wrap/sub/Sub01NewProducts/Sub01NewProducts.jsx";
import Sub02BestProducts from "./wrap/sub/Sub02BestProducts/Sub02BestProducts.jsx";
import Sub03FleaMarket from "./wrap/sub/Sub03FleaMarket/Sub03FleaMarket.jsx";
import Sub04SpecialOffer from "./wrap/sub/Sub04SpecialOffer/Sub04SpecialOffer.jsx";
import Sub05ProductDetail from "./wrap/sub/Sub05ProductDetail/Sub05ProductDetail.jsx";
import Sub06Cart from "./wrap/sub/Sub06Cart/Sub06Cart.jsx";
import Sub07Order from "./wrap/sub/Sub07Order/Sub07Order.jsx";
import Sub08Payment from "./wrap/sub/Sub08Payment/Sub08Payment.jsx";
import Sub09DeliveryDelete from "./wrap/sub/Sub09Delivery/Sub09DeliveryDelete.jsx";
import Sub09DeliveryList from "./wrap/sub/Sub09Delivery/Sub09DeliveryList.jsx";
import Sub09DeliveryUpdate from "./wrap/sub/Sub09Delivery/Sub09DeliveryUpdate.jsx";
import Sub09DeliveryWrite from "./wrap/sub/Sub09Delivery/Sub09DeliveryWrite.jsx";
import Sub10SingUpAdminDelete from "./wrap/sub/Sub10SingUpAdmin/Sub10SingUpAdminDelete.jsx";
import Sub10SingUpAdminList from "./wrap/sub/Sub10SingUpAdmin/Sub10SingUpAdminList.jsx";
import Sub10SingUpAdminUpdate from "./wrap/sub/Sub10SingUpAdmin/Sub10SingUpAdminUpdate.jsx";
import Sub10SingUpAdminWrite from "./wrap/sub/Sub10SingUpAdmin/Sub10SingUpAdminWrite.jsx";
import Sub10SingUpDelete from "./wrap/sub/Sub10SingUp/Sub10SingUpDelete.jsx";
import Sub10SingUpList from "./wrap/sub/Sub10SingUp/Sub10SingUpList.jsx";
import Sub10SingUpUpdate from "./wrap/sub/Sub10SingUp/Sub10SingUpUpdate.jsx";
import Sub10SignUpForm from "./wrap/sub/Sub10SingUp/Sub10SignUpForm.jsx";
import Sub11SignInAdminForm from "./wrap/sub/Sub11SignInAdmin/Sub11SignInAdminForm.jsx";
import Sub11SignInAdminIdSearch from "./wrap/sub/Sub11SignInAdmin/Sub11SignInAdminIdSearch.jsx";
import Sub11SignInAdminIdSearchResult from "./wrap/sub/Sub11SignInAdmin/Sub11SignInAdminIdSearchResult.jsx";
import Sub11SignInAdminPwSearch from "./wrap/sub/Sub11SignInAdmin/Sub11SignInAdminPwSearch.jsx";
import Sub11SignInAdminPwSearchResult from "./wrap/sub/Sub11SignInAdmin/Sub11SignInAdminPwSearchResult.jsx";
import Sub11SignInForm from "./wrap/sub/Sub11SignIn/Sub11SignInForm.jsx";
import Sub11SignInIdSearch from "./wrap/sub/Sub11SignIn/Sub11SignInIdSearch.jsx";
import Sub11SignInIdSearchResult from "./wrap/sub/Sub11SignIn/Sub11SignInIdSearchResult.jsx";
import Sub11SignInPwSearch from "./wrap/sub/Sub11SignIn/Sub11SignInPwSearch.jsx";
import Sub11SignInPwSearchResult from "./wrap/sub/Sub11SignIn/Sub11SignInPwSearchResult.jsx";
import Sub12NoticeBoardView from "./wrap/sub/Sub12NoticeBoard/Sub12NoticeBoardView.jsx";
import Sub12NoticeBoardList from "./wrap/sub/Sub12NoticeBoard/Sub12NoticeBoardList.jsx";
import Sub12NoticeBoardUpdate from "./wrap/sub/Sub12NoticeBoard/Sub12NoticeBoardUpdate.jsx";
import Sub12NoticeBoardWrite from "./wrap/sub/Sub12NoticeBoard/Sub12NoticeBoardWrite.jsx";
import Sub13NewsBoardDelte from "./wrap/sub/Sub13NewsBoard/Sub13NewsBoardDelte.jsx";
import Sub13NewsBoardList from "./wrap/sub/Sub13NewsBoard/Sub13NewsBoardList.jsx";
import Sub13NewsBoardUpdate from "./wrap/sub/Sub13NewsBoard/Sub13NewsBoardUpdate.jsx";
import Sub13NewsBoardWrite from "./wrap/sub/Sub13NewsBoard/Sub13NewsBoardWrite.jsx";
import Sub14OneToOneInqueryBoardDelete from "./wrap/sub/Sub14OneToOneInqueryBoard/Sub14OneToOneInqueryBoardDelete.jsx";
import Sub14OneToOneInqueryBoardList from "./wrap/sub/Sub14OneToOneInqueryBoard/Sub14OneToOneInqueryBoardList.jsx";
import Sub14OneToOneInqueryBoardUpdate from "./wrap/sub/Sub14OneToOneInqueryBoard/Sub14OneToOneInqueryBoardUpdate.jsx";
import Sub14OneToOneInqueryBoardWrite from "./wrap/sub/Sub14OneToOneInqueryBoard/Sub14OneToOneInqueryBoardWrite.jsx";
import Sub15FAQComponent from "./wrap/sub/Sub15FAQ/Sub15FAQComponent.jsx";
import NotPage404Component from "./wrap/NotPage404Component.jsx";
import {Route,Routes, useLocation} from "react-router-dom";
import Sub16WishlistComponent from "./wrap/sub/Sub16Wishlist/Sub16WishlistComponent.jsx";
import ConfirmModalComponent from "./wrap/ConfirmModalComponent.jsx";
import {useDispatch, useSelector} from "react-redux";
import MainModalComponent from "./wrap/MainModalComponent.jsx";

import {productAddAction} from '../store/viewProduct.js';  // 최근본상품 리듀서 액션메서드
import {wishListAddAction} from '../store/wishList.js';    // 위시리스트 리듀서 액션메서드
import {mainModalAction} from "../store/mainModal.js";     // 메인모달 리듀서 액션메서드
import {cartAction} from "../store/cart.js";               // 장바구니 리듀서 액션메서드

import { useCookies } from "react-cookie";
import ReactDaumPostcode from "./wrap/ReactDaumPostcode.jsx";
import { daumPostcodeAction } from "../store/daumPostcode.js";
import { signInAction } from "../store/signIn.js";
import { signupUpdateAction } from "../store/signupUpdate.js";
import WindowScrollTop from "./wrap/custom/WindowScrollTop.jsx";

export default function WrapComponent(){

    const location  = useLocation();
    const [cookies] = useCookies();
    const dispatch = useDispatch();
    const 컨펌모달 = useSelector((state)=>state.confirmModal );
    const 메인모달 = useSelector((state)=>state.mainModal );
    const isOpen = useSelector((state)=>state.daumPostcode.isOpen );
    
    

    // #section3 해시 태그 이동 바로가리  
    React.useEffect(()=>{
        if(location.hash){
            // console.log( location )  
            // 1. path - key  2. pathname /  3. hash #  4. state  5. search ?쿼리스트링

            // console.log( location.hash )
            document.querySelector(location.hash).scrollIntoView({behavior: 'smooth'});
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.key])  // 해시값이 변경되면 key 항상 변경된다.
    
    
    React.useEffect(()=>{

        // 1. 로컬스토레이지 키, 액션메스드 코드정리(리팩토리)
        //    (최근본상품, 위시리스트, 장바구니)
        //    action: productAddAction 액션메서드는 함수 이므로 그대로 사용 한다.
        //    문자열로 처리하면 안됩니다.
        const localStorage_keys_actions = [
            {key: 'viewProduct',    action: productAddAction},
            {key: 'wishList',       action: wishListAddAction},
            {key: 'cart',           action: cartAction},
            {key: 'daumPostcode',   action: daumPostcodeAction},
            {key: 'hongo_sign_in',   action: signInAction},
            {key: 'signupUpdate',   action: signupUpdateAction}
        ]

        try {
            // 로컬스토레이지 => 키, 액션
            localStorage_keys_actions.forEach(({key, action})=>{
                const imsi1 = JSON.parse(localStorage.getItem(key));
                if(imsi1){
                    dispatch( action(imsi1) )
                }
            })          
            // 세션스토레이지 => 키, 액션
            localStorage_keys_actions.forEach(({key, action})=>{
                const imsi1 = JSON.parse(sessionStorage.getItem(key));
                if(imsi1){
                    dispatch( action(imsi1) )
                }
            })          
        }
        catch(err){
            console.log( err );
        }

        

        // 2. 쿠키 => 키, 밸류, 액션, 스테이트(상태관리)
        const cookie_keys_values_actions_state = [
            {
                key: 'HONGO_MAIN_MODAL', 
                value: 'MAIN_MODAL_CLOSE_1DAY', 
                action: mainModalAction, 
                state: {
                    imgSrc: './images/main_modal/main_modal.jpg',
                    isOpen: true
                }
            }
        ]
        // 쿠키 반복 구현
        try{
            cookie_keys_values_actions_state.forEach(({key, value, action, state})=>{
                const res = cookies[key]===value ? { imgSrc: '', isOpen: false } : {imgSrc: state.imgSrc,    isOpen: state.isOpen}
                dispatch(action(res))
            })
        }
        catch(err){
            return console.log( err );
        }


    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);





    
    return (
        <div id="wrap">            
            <Routes>
                <Route path='/' element={<HeaderComponent />}>
                    <Route index element={<MainComponent /> } />
                    <Route path='/main' element={<MainComponent /> } />                          
                    <Route path='/sub01NewProducts' element={<Sub01NewProducts />} />
                    <Route path='/sub02BestProducts' element={<Sub02BestProducts />} />
                    <Route path='/sub03FleaMarket' element={<Sub03FleaMarket />} />
                    <Route path='/sub04SpecialOffer' element={<Sub04SpecialOffer />} />
                    <Route path='/sub05ProductDetail' element={<Sub05ProductDetail />} />
                    <Route path='/sub06Cart' element={<Sub06Cart />} />
                    <Route path='/sub07Order' element={<Sub07Order />} />
                    <Route path='/sub08Payment' element={<Sub08Payment />} />
                    <Route path='/sub09DeliveryDelete' element={<Sub09DeliveryDelete />} />
                    <Route path='/sub09DeliveryList' element={<Sub09DeliveryList />} />
                    <Route path='/sub09DeliveryUpdate' element={<Sub09DeliveryUpdate />} />
                    <Route path='/sub09DeliveryWrite' element={<Sub09DeliveryWrite />} />
                    <Route path='/sub10SingUpDelete' element={<Sub10SingUpDelete />} />
                    <Route path='/sub10SingUpList' element={<Sub10SingUpList />} />
                    <Route path='/sub10SingUpUpdate' element={<Sub10SingUpUpdate />} />
                    <Route path='/sub10SignUpForm' element={<Sub10SignUpForm />} />
                    <Route path='/sub10SingUpAdminDelete' element={<Sub10SingUpAdminDelete />} />
                    <Route path='/sub10SingUpAdminList' element={<Sub10SingUpAdminList />} />
                    <Route path='/sub10SingUpAdminUpdate' element={<Sub10SingUpAdminUpdate />} />
                    <Route path='/sub10SingUpAdminWrite' element={<Sub10SingUpAdminWrite />} />
                    <Route path='/sub11SignInForm' element={<Sub11SignInForm />} />
                    <Route path='/sub11SignInIdSearch' element={<Sub11SignInIdSearch />} />
                    <Route path='/sub11SignInIdSearchResult' element={<Sub11SignInIdSearchResult />} />
                    <Route path='/sub11SignInPwSearch' element={<Sub11SignInPwSearch />} />
                    <Route path='/sub11SignInPwSearchResult' element={<Sub11SignInPwSearchResult />} />
                    <Route path='/sub11SignInAdminForm' element={<Sub11SignInAdminForm />} />
                    <Route path='/sub11SignInAdminIdSearch' element={<Sub11SignInAdminIdSearch />} />
                    <Route path='/sub11SignInAdminIdSearchResult' element={<Sub11SignInAdminIdSearchResult />} />
                    <Route path='/sub11SignInAdminPwSearch' element={<Sub11SignInAdminPwSearch />} />
                    <Route path='/sub11SignInAdminPwSearchResult' element={<Sub11SignInAdminPwSearchResult />} />
                    <Route path='/sub12NoticeBoardView' element={<Sub12NoticeBoardView />} />
                    <Route path='/sub12NoticeBoardList' element={<Sub12NoticeBoardList />} />
                    <Route path='/sub12NoticeBoardUpdate' element={<Sub12NoticeBoardUpdate />} />
                    <Route path='/sub12NoticeBoardWrite' element={<Sub12NoticeBoardWrite />} />
                    <Route path='/sub13NewsBoardDelte' element={<Sub13NewsBoardDelte />} />
                    <Route path='/sub13NewsBoardList' element={<Sub13NewsBoardList />} />
                    <Route path='/sub13NewsBoardUpdate' element={<Sub13NewsBoardUpdate />} />
                    <Route path='/sub13NewsBoardWrite' element={<Sub13NewsBoardWrite />} />
                    <Route path='/sub14OneToOneInqueryBoardDelete' element={<Sub14OneToOneInqueryBoardDelete />} />
                    <Route path='/sub14OneToOneInqueryBoardList' element={<Sub14OneToOneInqueryBoardList />} />
                    <Route path='/sub14OneToOneInqueryBoardUpdate' element={<Sub14OneToOneInqueryBoardUpdate />} />
                    <Route path='/sub14OneToOneInqueryBoardWrite' element={<Sub14OneToOneInqueryBoardWrite />} />
                    <Route path='/sub15FAQComponent' element={<Sub15FAQComponent />} />
                    <Route path='/sub16WishlistComponent' element={<Sub16WishlistComponent />} />
                    <Route path='/null' element={<NotPage404Component />} />
                </Route>
            </Routes>    

            <FooterComponent />
            {/* 모든 모달 위치는 여기 아래에 배치 */}
            {
                컨펌모달.isOpen && <ConfirmModalComponent />
            }

            {/* 메인모달 */}
            {
                메인모달.isOpen && <MainModalComponent />
            }

            {/* 카카오주속검색 API */}
            {
                isOpen && <ReactDaumPostcode />
            }

            {/* 커스텀컴포넌트 */}
            {/* 라우터 네비게이트 구현 무조건 화면의 맨 상단 top 0 이동 */} 
            <WindowScrollTop />
        </div>
    )
}