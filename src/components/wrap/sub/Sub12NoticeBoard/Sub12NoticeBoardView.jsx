import React from "react";
import './scss/Sub12NoticeBoardView.scss';
import { useLocation, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { confirmModalAction } from "../../../../store/confirmModal";

export default function Sub12NoticeBoardView(){

    const admin = useSelector((state)=>state.signIn.admin)
    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();
   
    const [state, setState] = React.useState({
        공지사항: ''
    })

    React.useEffect(()=>{

         // 삭제 할 까요? 예 / 아니오
        const formData = new FormData();
        formData.append('idx', location.state.idx);

        axios({
            url:'/hongo/notice_table_hit_select.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{

            console.log( res.data )

            if(res.status===200){
                if(res.data!==0){

                    setState({
                        ...state,
                        공지사항: res.data
                    })
                }
                
            }
        })
        .catch()


    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[location.state])


    // 글쓰기
    const onClickWrite=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardWrite');
    }



    // 글목록 클릭 이벤트
    const onClickList=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardList');
    }


    // 글삭제 클릭 이벤트
    // 글삭제
    const onClickDelete=(e)=>{
        e.preventDefault();
        // 삭제 할 까요? 예 / 아니오
        const formData = new FormData();
        formData.append('idx', location.state.idx);

        axios({
            url:'/hongo/notice_table_delete.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{
            if(res.status===200){
                if(res.data===1){
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글삭제 성공',
                        isOpen: true,
                        isYesNo: false
                    }))
                    navigate('/sub12NoticeBoardList');
                }
                else{
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글삭제 실패!',
                        isOpen: true,
                        isYesNo: false
                    }))
                }
            }
        })
        .catch()

    }

    // 글수정 클릭 이벤트
    const onClickUpdate=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardUpdate', {state: location.state});
    }

    return(
        <main id="sub12NoticeBoardView">
            <section id="section1">
                <div className="container">
                    <div className="title">
                        <h2>공지사항</h2>
                    </div>

                    <div className="content">

                        <div className="position-box">
                            <Link to="/" title="홈"><i className="bi bi-house-door"></i></Link> 
                            <span className="arrow"><i className="bi bi-chevron-right"></i></span> 
                            <em><strong>공지사항</strong></em>
                        </div>

                        <div className="notice-view-box">
                            <div className="header">
                                <ul>
                                    <li className="row row1">
                                        <h3>{location.state.wSubject}</h3>
                                    </li>
                                    <li className="row row2">
                                        <span><strong>글번호</strong><em>{state.공지사항.idx}</em></span>
                                        <span><strong>글분류</strong><em>{state.공지사항.wType}</em></span>
                                        <span><strong>등록일</strong><em>{state.공지사항.wDate}</em></span>
                                        <span><strong>수정일</strong><em>{state.공지사항.wUpdate}</em></span>
                                        <span><strong>조회수</strong><em>{state.공지사항.wHit}</em></span>
                                        <span><strong>아이디</strong><em>{state.공지사항.wId}</em></span>
                                        <span><strong>작성자</strong><em>{state.공지사항.wName}</em></span>
                                    </li>                                   
                                </ul>
                            </div>   
                            
                            <div className="view">
                                <div className="contents">
                                   <p>{state.공지사항.wContent}</p>
                                </div>
                            </div>   

                            <div className="footer">
                                <button onClick={onClickList}>글목록</button>
                            {
                                admin &&
                                <>
                                    <button onClick={onClickWrite}>글쓰기</button>
                                    <button onClick={onClickDelete}>글삭제</button>
                                    <button onClick={onClickUpdate}>글수정</button>
                                </>
                            }
                            </div>
                        </div>
                    </div>
                </div>
            </section>         
            
        </main>
    )
}