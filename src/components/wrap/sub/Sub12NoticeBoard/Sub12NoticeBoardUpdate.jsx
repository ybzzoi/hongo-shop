import React from "react";
import './scss/Sub12NoticeBoardUpdate.scss';
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import {confirmModalAction} from '../../../../store/confirmModal'
export default function Sub12NoticeBoardUpdate(){

    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();

    const [state, setState] = React.useState({
        idx : "",
        wType : "",
        wSubject : "",  // 수정내용
        wContent : "",  // 수정내용       
        wId : "",       // 로그인 아이디 자동 등록
        wName : "",     // 로그인 이름 자동 등록
        wDate : "",     // 자동 DB 저장 등록일
        wUpdate : "",   // 수정내용 자동 날짜 등록 프론트 날짜 지정
        wDel : "",      // 글삭제 => 1,  0 => 글삭제 복구 / 목록에서 0 인경우만 출력
        wHit : ""       // 글목록 조회수 증가
    });

    React.useEffect(()=>{
        
        try{
            setState({
                ...state,
                idx : location.state.idx,
                wType : location.state.wType,
                wSubject : location.state.wSubject,
                wContent: location.state.wContent,
                wUpdate: location.state.wUpdate,
                wId: location.state.wId,
                wName: location.state.wName,
                wDate: location.state.wDate,
                wDel: location.state.wDel,
                wHit: location.state.wHit
            })
        }
        catch(err) {
            console.log( err )
            return;
        }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[location.state])


    // 제목 수정 온체인지 이벤트
    const onChangewSubject=(e)=>{
        setState({
            ...state,
            wSubject: e.target.value
        })
    }

    // 내용 수정 온체인지 이벤트
    const onChangewContent=(e)=>{
        setState({
            ...state,
            wContent: e.target.value
        })
    }



  // 글목록 클릭 이벤트
    const onClickList=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardList');
    }
    // 글삭제 클릭 이벤트


    // 글수정 클릭 이벤트
    const onSubmitUpdateForm=(e)=>{
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('idx', state.idx);
        formData.append('wSubject', state.wSubject);
        formData.append('wContent', state.wContent);

        axios({
            url:'/hongo/notice_table_update.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{
            
            console.log( res.data )

            if(res.status===200){
               if(res.data===1) {
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글수정 성공!',
                        isOpen: true,
                        isYesNo: false
                    }))
                    navigate('/sub12NoticeBoardList');
               }
               else{
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글수정 실패!',
                        isOpen: true,
                        isYesNo: false
                    }))
               }
            }
        })
        .catch((err)=>{
            console.log( err )
        });

    }


    // 글쓰기
    const onClickWrite=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardWrite');
    }


    // 글삭제
    const onClickDelete=(e)=>{
        e.preventDefault();
        
        // 삭제할 글번호
        // 삭제 PHP DELETE SQL 사용
        const formData = new FormData();
        formData.append('idx', state.idx);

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


    return(
        <main id="sub12NoticeBoardUpdate" className="sub">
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


                    <form onSubmit={onSubmitUpdateForm}>
                        <div className="notice-view-box">
                            <div className="header">
                                <ul>
                                    <li className="row row1">
                                        <h3>
                                            <input 
                                                type="text" 
                                                name="wSubject"
                                                id="wSubject"
                                                value={state.wSubject}
                                                onChange={onChangewSubject}
                                            />
                                        </h3>
                                    </li>
                                    <li className="row row2">
                                        <span><strong>글번호</strong><em>{state.idx}</em></span>
                                        <span><strong>글분류</strong><em>{state.wType}</em></span>
                                        <span><strong>등록일</strong><em>{state.wDate}</em></span>
                                        <span><strong>수정일</strong><em>{state.wUpdate}</em></span>
                                        <span><strong>조회수</strong><em>{state.wHit}</em></span>
                                        <span><strong>아이디</strong><em>{state.wId}</em></span>
                                        <span><strong>작성자</strong><em>{state.wName}</em></span>
                                    </li>                                   
                                </ul>
                            </div>   
                            
                            <div className="view">
                                <div className="contents">
                                   <p>
                                        <textarea 
                                            name="wContent" 
                                            id="wContent" 
                                            value={state.wContent}
                                            onChange={onChangewContent}
                                        ></textarea>                                       
                                    </p>
                                </div>
                            </div>   

                            <div className="footer">
                                <div className="left">
                                    <button onClick={onClickList}>글목록</button>
                                    <button onClick={onClickWrite}>글쓰기</button>
                                    <button onClick={onClickDelete}>글삭제</button>
                                </div>
                                <div className="right">
                                    <button type="submit">수정하기</button>
                                </div>

                            </div>
                        </div>
                    </form>    
                    </div>
                </div>
            </section>    
        </main>
    )
}