import React from "react";
import './scss/HeaderComponent.scss';
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logOutAction } from "../../store/signIn";
import axios from "axios";
import { signupUpdateAction } from "../../store/signupUpdate";
import useCustomA from "./custom/useCustomA";


export default function HeaderComponent(){

    const {onClickA} = useCustomA();
 
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const 이름 = useSelector((state)=>state.signIn.이름); // 리덕의 리듀서이름 signIn 로그인 이름
    const 아이디 = useSelector((state)=>state.signIn.아이디); // 리덕의 리듀서이름 signIn 로그인 이름
    const admin = useSelector((state)=>state.signIn.admin); // 리덕의 리듀서이름 signIn 로그인 이름



    const 장바구니 = useSelector((state)=>state.cart.장바구니)    

    // 로그인 본인 이름 => 개인정보수정 클릭하면
    const onClickUserName=(e)=>{
        e.preventDefault();


        // 2. 서버에서 아이디를 이용해서 전체 정보를 가져오기(조회) 
        // signup_table_select.php 
        // SELECT * FROM signup_table WHERE userId=아이디

        const formData = new FormData();
        formData.append('userId', 아이디)

        axios({
            url:'/hongo/signup_table_select.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{

            if(res.status===200){
                if(res.data!==0){    
                    console.log( res.data )                
                    navigate('/sub10SingUpUpdate');
                    dispatch(signupUpdateAction(res.data))
                }
            }

        })
        .catch((err)=>{
            console.log( err )
        });

        // 3. 가져온 개인정보를 상태변수에 저장한다. => 폼요소에 자동으로 바인딩된다.

    }

    // 로그아웃
    const onClickLogout=(e)=>{
        e.preventDefault();        
        dispatch(logOutAction());   // 리덕스 로그인 정보 삭제
        navigate('/main');          // 홈으로 이동
    }

    React.useEffect(()=>{
          // 스크롤 변수
          let newScr = 0;  // 새로운 스크롤 탑값 기억
          let oldScr = 0;  // 이전의 스크롤 탑값 기억
          const header = document.querySelector('#header');

          // GNB & LNB 변수
          const mainBtn = document.querySelectorAll('.main-btn');  // 7개
          const sub = document.querySelectorAll('.sub');           // 7개

          const subSubLine1 = document.querySelector('.sub-sub-line1'); // 서브5  li 라인
          const subSubLine2 = document.querySelector('.sub-sub-line2'); // 서브5  li 라인
          const subSubLine3 = document.querySelector('.sub-sub-line3'); // 서브5  li 라인

          const sub5Btn1 = document.querySelector('.sub5-btn1');  // 서브5 서브버튼1 
          const sub5Btn2 = document.querySelector('.sub5-btn2');  // 서브5 서브버튼2 
          const sub5Btn3 = document.querySelector('.sub5-btn3');  // 서브5 서브버튼3 
          
          const sub5Sub1 = document.querySelector('.sub5-sub1');  // 서브5 서브메뉴1
          const sub5Sub2 = document.querySelector('.sub5-sub2');  // 서브5 서브메뉴2
          const sub5Sub3 = document.querySelector('.sub5-sub3');  // 서브5 서브메뉴3

          const gnb = document.querySelector('#gnb');              // 1개         
          const mobileBtn = document.querySelector('.mobile-btn');              // 1개         
          let currentBtnNum = 0;  // 현재 버튼 번호 기억

          ///////////////////////////////////////////
          // 0. 스크롤 이벤트 시작
          ///////////////////////////////////////////
          scrollEvent();
          function scrollEvent(){
               newScr = window.scrollY;               
               if(window.scrollY===0){
                    header.classList.add('bg')
                    header.classList.remove('on')
               }
               else {
                    header.classList.remove('bg')
                    if(newScr-oldScr<0){  // UP  위로                     
                         header.classList.remove('on')
                    }
                    if(newScr-oldScr>0){  // DOWN 아래로 
                         header.classList.add('on');
                         
                    }
                    mobileFormat(); // 모바일 초기화
               }
               oldScr = newScr
          }

          // 스크롤 이벤트 발생하면 실행
          window.addEventListener('scroll', ()=>scrollEvent() )

          ///////////////////////////////////////////
          // 0. 스크롤 이벤트 끝
          ///////////////////////////////////////////



          ///////////////////////////////////////////
          // 1. 윈도우 리사이즈 시작
          ///////////////////////////////////////////
          // 데스크탑 초기화 함수 => 모바일 에서 초기화
           function desktopFormat(){
               // 메인버튼
               mainBtn.forEach((item2)=>{
                    item2.classList.remove('on'); // className 에 삭제
               })
               // 서브메뉴
               sub.forEach((item2, i)=>{
                    sub[i].style.transition = 'all 0s ease-in-out';
                    sub[i].classList.remove('on');
               })
               // 서브서브 메뉴 초기화
               sub5Sub1.classList.remove('on');
               sub5Sub2.classList.remove('on');
               sub5Sub3.classList.remove('on');
               
           }

          // 모바일 초기화 함수 => 데스크탑에서 초기화
          function mobileFormat(){               
               mobileBtn.classList.remove('on');
               gnb.classList.remove('on');
               sub.forEach((item, i)=>{
                    sub[i].style.transition = 'all 0s ease-in-out';
                    sub[i].classList.remove('on');
               })
               return;
          }





          // 데스크탑 함수
          // 메인버튼 마우스엔터 이벤트 핸들러
          const mainBtnmouseenter=(e, idx)=>{
               // 메인버튼
               mainBtn.forEach((item2)=>{
                    item2.classList.remove('on'); // className 에 삭제
               })
               e.target.classList.add('on');  // className 에 추가

               // 서브메뉴
               sub.forEach((item2, i)=>{
                    sub[i].style.transition = 'all 0s ease-in-out';
                    sub[i].classList.remove('on');
               })
               
               sub[idx].style.transition = 'all 0.3s ease-in-out';
               sub[idx].classList.add('on');

               currentBtnNum = idx;  // 현재버튼번호
          }

          const deskTopFn=()=>{
               // 데스크탑
               // 7개 메인버튼 이벤트
               // 메인버튼.addEventListener('이벤트', (e)=>이벤트핸들러(e, 매개변수) ) // 이벤트 등록
               // 메인버튼.removeEventListener('이벤트', (e)=>이벤트핸들러(e, 매개변수) ) // 이벤트 제거
               mainBtn.forEach((item, idx)=>{
                    mainBtn[idx].addEventListener('mouseenter', (e)=>mainBtnmouseenter(e, idx))  
               });

               // GNB 영역 떠나면 => 해당하는 버튼과 서브메뉴만 트랜지션 적용
               gnb.addEventListener('mouseleave', ()=>{     
                    mainBtn[currentBtnNum].style.transition = 'all 0.3s ease-in-out'
                    mainBtn[currentBtnNum].classList.remove('on');

                    sub[currentBtnNum].style.transition = 'all 0.3s ease-in-out'
                    sub[currentBtnNum].classList.remove('on');
               })


               // 서브5 버튼1 => sub5Btn1 마우스오버(mouseenter) show
               // 서브-서브 구현
               sub5Btn1.addEventListener('mouseenter', (e)=>{
                    sub5Sub1.classList.add('on');
               })

               // 서브5 li 라인1 => subSubLine1 마우스아웃(mouseleave) hide
               // 서브-서브 구현
               subSubLine1.addEventListener('mouseleave', (e)=>{
                    sub5Sub1.classList.remove('on');
               })

               // 서브5 버튼2 => sub5Btn1 마우스오버(mouseenter) show
               // 서브-서브 구현
               sub5Btn2.addEventListener('mouseenter', (e)=>{
                    sub5Sub2.classList.add('on');
               })

               // 서브5 li 라인2 => subSubLine2 마우스아웃(mouseleave) hide
               // 서브-서브 구현
               subSubLine2.addEventListener('mouseleave', (e)=>{
                    sub5Sub2.classList.remove('on');
               })

               // 서브5 버튼3 => sub5Btn3 마우스오버(mouseenter) show
               // 서브-서브 구현
               sub5Btn3.addEventListener('mouseenter', (e)=>{
                    sub5Sub3.classList.add('on');
               })

               // 서브5 li 라인3 => subSubLine3 마우스아웃(mouseleave) hide
               // 서브-서브 구현
               subSubLine3.addEventListener('mouseleave', (e)=>{
                    sub5Sub3.classList.remove('on');
               })

          }

          // 모바일 함수
          const mobileFn=()=>{

               // 모바일
               // GNB 모바일 햄버거 버튼 클릭 이벤트
               mobileBtn.addEventListener('click', (e)=>{
                    e.preventDefault();
                    // 모바일버튼
                    mobileBtn.classList.contains('on') ? mobileBtn.classList.remove('on') : mobileBtn.classList.add('on');
                    // gnb 보이기
                    gnb.style.transition = 'height 0.2s ease-in-out';
                    gnb.classList.contains('on') ? gnb.classList.remove('on') : gnb.classList.add('on');
                    return;
               })

               // 메인버튼, 서브메뉴 갯수, 높이 가변형 구현
               // 아코디언 메뉴 구현
               // 메인버튼 클릭 이벤트  
               // 서브메뉴 클래스 속성 사용하여 구현
               let subHeight = Array(mainBtn.length).fill(0); // 높이 배열 변수
               let t = Array(mainBtn.length).fill(false);     // 토글 배열 변수
               mainBtn.forEach((item, idx)=>{
                    
                    // 데스크탑 마우스엔트 이벤트핸들러 제거
                    // mainBtn[idx].removeEventListener('mouseenter', (e)=>mainBtnmouseenter(e, idx)) 

                    // 서브메뉴 7의 높이 확인하고 배열에 저장하기
                    subHeight[idx] = sub[idx].scrollHeight;
                    console.log( subHeight  );

                    // 메인버튼 클릭 이벤트 리스너
                    mainBtn[idx].addEventListener('click', (e)=>{
                         e.preventDefault();
                         // 아코디언 구현
                         
                         // on 클래스 속성이 있다면 true 를 반환 
                         // on 클래스 속성이 없다면 false 를 반환 
                         // console.log( sub[idx].classList.contains('on') )

                         if(t[idx]){ //  true 이면                              
                              sub[idx].style.transition = 'all 0.3s ease-in-out';
                              sub[idx].style.height = 0;
                              t[idx] = false;
                         }
                         else { //  false 이면                             
                              t[idx] = true;
                              // 서브메뉴
                              sub.forEach((item2, i)=>{
                                   sub[i].style.transition = 'all 0s ease-in-out';
                                   sub[i].style.height = 0;
                              })
                              sub[idx].style.transition = 'all 0.3s ease-in-out';
                              sub[idx].style.height = `${subHeight[idx]}px`;
                         }
                    })  
               });


          }

          // 리사이즈 함수
          const windowResize=()=>{
               if(window.innerWidth > 991){  
                    mobileFormat(); // 모바일 초기화 함수
                    deskTopFn(); // 데스크탑 함수
               }
               else{
                    desktopFormat();   // 데스크탑 초기화 함수
                    mobileFn();  // 모바일 함수
               }
          }
          windowResize(); // 로딩시

          // 리사이즈 이벤트 등록
          window.addEventListener('resize', ()=>windowResize() )
          ///////////////////////////////////////////
          // 윈도우 리사이즈 끝
          ///////////////////////////////////////////


    },[])




    return(
    <>
        <header id="header">
            <div className="left">
                <h1>
                    <a href="!#" onClick={(e)=>onClickA(e, "/")} title="Hongo">
                        <img src="./images/logo.png" alt="" />
                    </a>
                </h1>
            </div>
            <div className="center">
                <nav id="gnb">
                    <ul>
                        <li>
                            <a href="!#" onClick={(e)=>onClickA(e, "/")} title="Home" className="main-btn">
                                <span>Home</span>
                            </a>
                            <div className="sub sub1">
                                <div className="container">
                                    <ul className="sub1-ul">
                                        <li><a href="!#" onClick={(e)=>onClickA(e, null)}><img src="./images/fashion-menu-1.jpg" alt=""/><strong>Fashion</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/furniture-menu.jpg" alt=""/><strong>Furniture</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/jewellery-menu.jpg" alt=""/><strong>Jewellery</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/watch-menu.jpg" alt=""/><strong>Watch</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/electronic-menu.jpg" alt=""/><strong>Electronic</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/decor-menu.jpg" alt=""/><strong>Decor</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/sports-menu.jpg" alt=""/><strong>Sports</strong></a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/lingerie-menu.jpg" alt=""/><strong>Lingerie</strong></a></li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li>
                            <a href="!#" onClick={(e)=>onClickA(e, "/sub01NewProducts")} title="신상품" className="main-btn"><span>신상품</span></a>
                            <div className="sub sub2">
                                <div className="container">
                                    <div className="sub2-row1">
                                        <ul>
                                            <li>
                                                <dl>
                                                    <dt><strong>Shop style</strong></dt>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Classic</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Minimalist</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Metro</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Flat</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Modern</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Clean</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Masonry</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Standard</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-List</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Simple</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shop-Boxed</a></dd>
                                                </dl>
                                            </li>
                                            <li>
                                                <dl>
                                                    <dt>    <strong>Product page style</strong></dt>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Classic</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Right content</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Carousel</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Left content</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Default</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Sticky</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Modern</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Extended descriptions</a></dd>
                                                </dl>                                            
                                            </li>
                                            <li>
                                                <dl>
                                                    <dt>    <strong>Product types</strong></dt>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Simple</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Variable</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Grouped</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-External / Affiliate</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Sale</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Out of stock</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Video</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-New</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-360° degree</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Product-Countdown deal</a></dd>
                                                </dl>                                                
                                            </li>
                                            <li>
                                                <dl>
                                                    <dt>    <strong>Shop style</strong></dt>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>User dashboard</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>My account</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Order tracking</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Cart</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Checkout</a></dd>
                                                    <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Wishlist</a></dd>
                                                </dl>                                             
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="sub2-row2">
                                        <ul>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/menu-banner-01.jpg" alt=""/></a></li>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/menu-banner-02.jpg" alt=""/></a></li>
                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/menu-banner-03.jpg" alt=""/></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </li>
                        <li>
                            <a href="!#" onClick={(e)=>onClickA(e, "/sub02BestProducts")} title="베스트" className="main-btn"><span>베스트</span></a>
                            <div className="sub sub3">
                                <div className="container">
                                    <ul className="sub3-ul">
                                        <li>
                                            <dl>
                                                <dt><strong>Product categories</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-3-64x64.jpg" alt=""/><span>Casual shirts</span></a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-2-64x64.jpg" alt=""/><span>Leather bags</span></a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-8-64x64.jpg" alt=""/><span>Men's shorts</span></a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-1-64x64.jpg" alt=""/><span>Polo t-shirts</span></a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-4-64x64.jpg" alt=""/><span>Short skirts</span></a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/category-5-64x64.jpg" alt=""/><span>Winter jackets</span></a></dd>
                                            </dl>
                                        </li>
                                        <li>
                                            <dl>
                                                <dt><strong>Featured products</strong></dt>
                                                <dd>
                                                    <div className="left">
                                                        <a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/image-hotspot-02-84x107.jpg" alt="" /></a>
                                                    </div>
                                                    <div className="right">
                                                        <ul>
                                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Stylish shirt</a></li>
                                                            <li><span>★★★★★★</span></li>
                                                            <li><strong>$120.00</strong></li>
                                                        </ul>                                                                                                    
                                                    </div>
                                                </dd>
                                                <dd>
                                                    <div className="left">
                                                        <a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/fashion-featured-products-02-84x107.jpg" alt=""/></a>
                                                    </div>
                                                    <div className="right">
                                                        <ul>
                                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Crewneck T-shirt</a></li>
                                                            <li><span>★★★★★★</span></li>
                                                            <li><strong>$120.00</strong></li>
                                                        </ul>                                                                                                    
                                                    </div>
                                                </dd>
                                                <dd>
                                                    <div className="left">
                                                        <a href='!#' onClick={(e)=>onClickA(e, null)}><img src="./images/fashion-featured-products-03-200x255.jpg" alt=""/></a>
                                                    </div>
                                                    <div className="right">
                                                        <ul>
                                                            <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Classic T-Shirt</a></li>
                                                            <li><span>★★★★★★</span></li>
                                                            <li><em>$50.00</em>&nbsp;&nbsp;<strong>$25.00</strong></li>
                                                        </ul>                                                                                                    
                                                    </div>
                                                </dd>
                                            </dl>
                                        </li>
                                        <li>
                                            <a href='!#' onClick={(e)=>onClickA(e, null)}>
                                                <img src="./images/sale-banner-02.jpg" alt=""/>
                                            </a>
                                        </li>
                                        <li>
                                            <a href='!#' onClick={(e)=>onClickA(e, null)}>
                                                <img src="./images/sale-banner-01.jpg" alt=""/>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li>
                            <a href="!#" onClick={(e)=>onClickA(e, "/sub03FleaMarket")} title="알뜰상품" className="main-btn"><span>알뜰상품</span></a>
                            <div className="sub sub4">
                                <div className="container">
                                    <ul className="sub4-ul">
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>
                                        <li>
                                            <dl>
                                                <dt>    <strong>Information pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Terms and conditions</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Privacy policy</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Size guide</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Help and support</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Payment method</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shipping and delivery</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Returns and refunds</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>FAQs</a></dd>
                                            </dl>                                        
                                        </li>
                                        <li>
                                            <dl>
                                                <dt>    <strong>Extra pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>404 error</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Coming soon</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Maintenance</a></dd>
                                            </dl>                                         
                                        </li>
                                        <li>
                                            <a href='!#' onClick={(e)=>onClickA(e, null)}>
                                                <img src="./images/menu-banner-04.jpg" alt=""/>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li>
                            <a href="!#" onClick={(e)=>onClickA(e, "/sub04SpecialOffer")} title="Blog" className="main-btn"><span>특가혜택</span></a>
                            <div className="sub sub5">
                                <div className="container">
                                    <ul className="sub5-ul">
                                        <li className="sub-sub-line sub-sub-line1">
                                            <a href='!#' onClick={(e)=>onClickA(e, null)} className="sub5-btn1">Blog standard <i className="bi bi-chevron-right"></i></a>
                                            <div className="sub-sub sub5-sub1">
                                                <div className="container">
                                                    <ul>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog full width</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog left sidebar</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog right sidebar</a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog side image</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog masonry</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog grid</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog clean</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog modern</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog text only</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog overlay image</a></li>
                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blog image</a></li>
                                        <li className="sub-sub-line sub-sub-line2">
                                            <a href='!#' onClick={(e)=>onClickA(e, null)} className="sub5-btn2">Post layout <i className="bi bi-chevron-right"></i></a>
                                            <div className="sub-sub sub5-sub2">
                                                <div className="container">
                                                    <ul>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Layout-Styles 01</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Layout-Styles 02</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Layout-Styles 03</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Layout-Styles 04</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Layout-Styles 05</a></li>
                                                    </ul>
                                                </div>
                                            </div>                                        
                                        </li>
                                        <li className="sub-sub-line  sub-sub-line3">
                                            <a href='!#' onClick={(e)=>onClickA(e, null)} className="sub5-btn3">Post type <i className="bi bi-chevron-right"></i></a>
                                            <div className="sub-sub sub5-sub3">
                                                <div className="container">
                                                    <ul>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Standard post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Gallery post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Images slider post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>HTML5 video post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Youtube video post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Vimeo video post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Audio post</a></li>
                                                        <li><a href='!#' onClick={(e)=>onClickA(e, null)}>Blockquote post</a></li>
                                                    </ul>
                                                </div>
                                            </div>                                        
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li>
                            <a href='!#' onClick={(e)=>onClickA(e, null)} title="Elements" className="main-btn"><span>Elements</span></a>
                            <div className="sub sub6">
                                <div className="container">
                                    <ul className="sub4-ul">
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                    </ul>
                                </div>
                            </div>    
                        </li>
                        <li>
                            <a href='!#' onClick={(e)=>onClickA(e, null)} title="Features" className="main-btn"><span>Features</span></a>
                            <div className="sub sub7">
                                <div className="container">
                                    <ul className="sub4-ul">
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>                                            
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>                                            
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>                                           
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact classic</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact modern</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Testimonials</a></dd>
                                            </dl>
                                        </li>  
                                        <li>
                                            <dl>
                                                <dt>    <strong>Basic pages</strong></dt>                                            
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>The team</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our brands</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Pricing plans</a></dd>
                                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                            </dl>
                                        </li>  
                                    </ul>
                                </div>
                            </div>                          
                        </li>
                    </ul>
                </nav>

                <a href='!#' onClick={(e)=>onClickA(e, null)} className="mobile-btn">
                    <i className="line line1"></i>
                    <i className="line line2"></i>
                    <i className="line line3"></i>
                </a>

            </div>
            <div className="right">
                <aside id="aside">
                    <ul>
                    {
                    이름!=='' ?
                        <>
                            <li className="member logout"><a href="!#" onClick={onClickLogout} title="로그아웃" style={{color:'#37a'}}>로그아웃</a></li>
                            <li className="member login-name"><a href="!#" onClick={onClickUserName} title={admin===true ? `ADMIN ${이름}님!` : `ADMIN ${이름}님!`}>{admin ? `ADMIN ${이름}` :  이름 }님!</a></li>
                            <li className="member delivery"><a href="!#" onClick={(e)=>onClickA(e, "/sub09DeliveryList", {state: {아이디: 아이디}} )} title="배송지">배송지</a></li>
                        </>
                    :
                        <>
                            <li className="member signup"><a href="!#" onClick={(e)=>onClickA(e, "/sub10SignUpForm")} title="회원가입">회원가입</a></li>
                            <li className="member login"><a href="!#" onClick={(e)=>onClickA(e, "/sub11SignInForm")} title="로그인">로그인</a></li>
                        </>
                    }
                        <li className="icon search"><a href='!#' onClick={(e)=>onClickA(e, null)} title="검색"><i className="bi bi-search"></i></a></li>
                        <li className="icon wishlist"><a href="!#" onClick={(e)=>onClickA(e, "/sub16WishlistComponent")} title="찜상품"><i className="bi bi-suit-heart"></i></a></li>
                        <li className="icon cart">
                            <a href="!#" onClick={(e)=>onClickA(e, "/sub06Cart")} title="장바구니"><i className="bi bi-cart3"></i></a>
                        {
                            장바구니.length > 0 &&
                            <strong>{장바구니.length}</strong>
                        }
                        </li>
                        <li className="member notice"><a href="!#" onClick={(e)=>onClickA(e, "/sub12NoticeBoardList")} title="공지사항">공지사항</a></li>
                    </ul>
                </aside>
            </div>
        </header>
        <Outlet />
    </>
    )
}