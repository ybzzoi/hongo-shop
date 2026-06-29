import React from "react";
import './scss/Sub12NoticeBoardList.scss';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import useCustomA from "../../custom/useCustomA";
import { useSelector } from "react-redux";

export default function Sub12NoticeBoardList(){

    const admin = useSelector((state)=>state.signIn.admin);

    const {onClickA} = useCustomA();
    const navigate = useNavigate();

    const [state, setState] = React.useState({
        공지사항: [],       // 원본 공지사항 항상 보관 유지
        필터공지사항: [],    // 출력용 및 필터 결과저장
        검색: '',
        셀렉트: '',
        페이지번호: []          // 페이지번호를 저장하는 배열
    })

    const [page, setPage] = React.useState(1);

    // 게산만 사용하는 일반변수 선언
    const list = 3;  // 한페이지 목록 줄수
    const 시작 = (page - 1) * list;
    const 끝   = 시작 + list;
    const 슬라이스 = state.필터공지사항.slice(시작,  끝);  // 한페이지 단위로 5줄씩 배열 저장

    // 그룹 페이지네이션
    // 1. 총페이지수(11) = 자리올림(state.필터공지사항.길이(21) / list(2))
    // 2. 페이지그룹 = 3   // 한화면의 보여줄 페이지번호의 갯수
    // 3. 현재그룹번호(0) = 자리내림((페이지 - 1)/페이지그룹(3))
    // 4. 총그룹수(4) = 자리올림(11 / 페이지그룹(3))  // [123], [456], [789], [1011]
    // 5. 그룹시작(1) = 현재그룹번호(0) * 페이지그룹(3) + 1
    // 6. 그룹끝(3)  =  Math.min((그룹시작(1) + 페이지그룹(3) - 1), 총페이지수(11) )  12, 11
    // 7. 페이지번호(123 / 456 / 789 / 10 11) = [...Array(그룹끝(3) - 그룹시작(1) + 1)].map((item, i)=>그룹시작+i)
    const 총페이지수 = Math.ceil(state.필터공지사항.length / list );
    const 페이지그룹 = 3;
    const 현재그룹번호 = Math.floor((page-1)/페이지그룹);
    const 총그룹수 = Math.ceil(총페이지수 / 페이지그룹);
    const 그룹시작 = 현재그룹번호 * 페이지그룹 + 1;
    const 그룹끝 =  Math.min( (그룹시작 + 페이지그룹 - 1), 총페이지수 );
    const 페이지번호 = [...Array(그룹끝 - 그룹시작 + 1)].map((item, i)=>그룹시작+i);

    // console.log( '총페이지수 : ',   `${총페이지수} = Math.ceil(${state.필터공지사항.length} / ${list} )`  )
    // console.log( '페이지그룹 : ',   3  )
    // console.log( '현재그룹번호 : ',   `${현재그룹번호} = Math.floor(${(page-1)}/${페이지그룹})`  )
    // console.log( '총그룹수 : ',   `${총그룹수} = Math.ceil(${총페이지수} / ${페이지그룹})`  )
    // console.log( '그룹시작 : ',   `${그룹시작} = ${현재그룹번호} * ${페이지그룹} + 1 ` )
    // console.log( '그룹끝 : ',   `${그룹끝} =  Math.min( (${그룹시작} + ${페이지그룹} - 1), ${총페이지수} )` )
    // console.log( '페이지번호 : ',   `${페이지번호} = [...Array(${그룹끝} - ${그룹시작} + 1)].map((item, i)=>${그룹시작}+i)` )






    // 1. 로딩시 공지사항 axios api 외부데이터가져오기 && 필터링 && 정렬
    React.useEffect(()=>{

       
        axios({
            url:'/hongo/notice_table_select.php',
            method: 'GET'
        })
        .then((res)=> {  
            if(res.status===200){
                if(res.data!==0){
                    let 공지사항 = res.data;

                    공지사항 = [
                        ...공지사항.filter((item)=>item.wType==='공지').sort((a, b)=> new Date(b.wDate) - new Date(a.wDate)), // 내림차순
                        ...공지사항.filter((item)=>item.wType==='일반').sort((a, b)=> new Date(b.wDate) - new Date(a.wDate))   // 내림차순
                    ]

                    setState({
                        ...state,
                        공지사항: 공지사항,
                        필터공지사항: 공지사항,
                                                      // 페이지 5개를 배열로 1 2 3 4 5 map 함수 이용 채우기
                        // 페이지번호: [1,2,3,4,5]      // 페이지번호 카운트 계산 = Math.ceil(state.공지사항.length/list) =>  1 2 3 4 5
                        // 페이지번호: [...Array(Math.ceil(21/5))].map((item, idx)=> idx+1 )
                        // 페이지번호: [...Array(Math.ceil(공지사항.length/list))].map((item, idx)=> idx+1 )

                    })
                }
            }
        })
        .catch((err)=>{
            console.log( err)
        })

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    // 검색 입력상 키보드 입력 이벤트 온체인지 이벤트
    const onChangeSearch=(e)=>{
        setState({
            ...state,
            검색: e.target.value
        })
    }



    // 폼전송 이벤트 온서브밋
    const onSubmitSearch=(e)=>{
        e.preventDefault();
        // console.log( state.셀렉트 ); // wName
        if(state.검색===''){
            setState({
                ...state,
                필터공지사항: state.공지사항, //  검색어가 없으면 전체 공지 출력
                셀렉트: ''
            })
        }
        else{
            setState({
                ...state,
                필터공지사항: state.공지사항.filter((item)=>item[state.셀렉트 === '' ? 'wSubject' : state.셀렉트].includes(state.검색)) // 검색어가 있으면 전체 공지에서 필터링 
            })
        }
       
    }

    // 셀렉트 
    const onChangeSelect=(e)=>{

        setState({
            ...state,
            셀렉트: e.target.value
        })
    }

    // 글쓰기
    const onClickWrite=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardWrite');
    }

    // 다음, 이전, 페이지번호 클릭 이벤트
    const onClickPage=(e, n)=>{
        e.preventDefault();
        setPage( n ) // 페이지 번호 변경
    }


    // 게시판 글보기 클릭 이벤트 히트 증가
    const onClickNoiceBoardHit=(e, idx)=>{
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('idx', idx);

       axios({
            url:'/hongo/notice_table_hit_count.php',
            method: 'POST',
            data: formData
        })
        .then((res)=> {  
            if(res.status===200){
                if(res.data===1){
                    console.log('히트증가')    
                }
            }
        })
        .catch((err)=>{
            console.log( err)
        })
    }

    return(
        <main id="sub12NoticeBoardList" className="sub">
            <section id="section1">

                <div className="top-title">
                    <div className="title-container">
                        <h2>공지사항</h2>
                        <span>
                            <a href='!#' onClick={(e)=>onClickA(e, '/')}><i className="bi bi-house-door"></i> <em>HOME</em></a>
                            <i className="bi bi-chevron-right"></i>
                            <em>공지사항</em>
                        </span>
                    </div>
                </div>

                <div className="container">

                    <div className="content">
                        <div className="serch-box">
                            <form onSubmit={onSubmitSearch}>
                                <div className="select">
                                    <select 
                                        name="select" 
                                        id="select"
                                        onChange={onChangeSelect}
                                        value={state.셀렉트}
                                    >
                                        <option value="">항목선택</option>
                                        <option value="wSubject">제목</option>
                                        <option value="wType">타입</option>
                                        <option value="wName">작성자</option>
                                    </select>
                                </div>
                                
                                <input 
                                    type="text" 
                                    id="search" 
                                    name="search" 
                                    onChange={onChangeSearch} 
                                    value={state.검색}
                                />
                                <button 
                                    type="submit"
                                >검색</button>
                            </form>
                        </div>

                        <div className="notice-list-box">
                            <div className="header">
                                <ul>
                                    <li className="col col1"><h3>NO.</h3></li>
                                    <li className="col col2"><h3>&nbsp;</h3></li>
                                    <li className="col col3"><h3>제목</h3></li>
                                    <li className="col col4"><h3>작성자</h3></li>
                                    <li className="col col5"><h3>날짜</h3></li>
                                    <li className="col col6"><h3>조회수</h3></li>
                                </ul>
                            </div>   
                            
                            <div className="list">
                                <ul>
                                {
                                    슬라이스.map((item, idx)=>
                                        <li className="row" key={idx} data-key={item.idx}>
                                            <ul>
                                                <li className="col col1"><span>{item.wType==='일반' ? item.idx : <i className="bi bi-volume-up-fill"></i> }</span></li>
                                                <li className="col col2"><span>{item.wType}</span></li>
                                                <li className="col col3" onClick={(e)=>onClickNoiceBoardHit(e, item.idx)}><Link to="/sub12NoticeBoardView" state={item}>{item.wSubject}</Link></li>
                                                <li className="col col4"><span>{item.wName}</span></li>
                                                <li className="col col5"><span>{`${new Date(item.wDate).getFullYear()}-${new Date(item.wDate).getMonth()}-${new Date(item.wDate).getDate()}`}</span></li>
                                                <li className="col col6"><span>{item.wHit}</span></li>
                                            </ul>
                                        </li>
                                    )
                                }
                                </ul>
                            </div>   


                            <div className="footer">
                                <div className="pagenation-box">

                                    {/* 처음 */}
                                {    
                                    현재그룹번호 > 0 &&
                                    <button className="icon1"  onClick={(e)=>onClickPage(e, 1)}><i className="bi bi-chevron-bar-left"></i></button>
                                }
                                    {/* 이전 */}
                                {
                                    그룹시작 > 1 && 
                                    <button className="icon2" onClick={(e)=>onClickPage(e, 그룹시작-1)}><i className="bi bi-chevron-left"></i></button>
                                }
                                    <ul>
                                    {
                                        페이지번호.map((n)=>
                                            <li key={n}  data-key={n} >
                                                <a href="!#" 
                                                    title={n} 
                                                    className={page===n ? "on" : ''}
                                                    onClick={(e)=>onClickPage(e, n)}
                                                >{n}</a>
                                            </li>
                                        )

                                    }
                                    </ul>

                                    {/* 다음 */}
                                {
                                    그룹끝 < 총페이지수 &&
                                    <button className="icon2" onClick={(e)=>onClickPage(e, 그룹끝+1)}><i className="bi bi-chevron-right"></i></button>
                                }
                                    {/* 끝 */}
                                {
                                    현재그룹번호 < (총그룹수-1) && 
                                    <button className="icon1" onClick={(e)=>onClickPage(e, 총페이지수)}><i className="bi bi-chevron-bar-right"></i></button>
                                }

                                </div>

                            {/* 관리자만 보인다. */}

                            {
                                admin && 
                                <div className="button-box">
                                    <button onClick={onClickWrite}>글쓰기</button>
                                </div>   
                            }
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </main>
    )
}