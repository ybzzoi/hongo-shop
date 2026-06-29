import React from "react";
import './scss/Sub12NoticeBoardWrite.scss';
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { confirmModalAction } from "../../../../store/confirmModal";

export default function Sub12NoticeBoardWrite(){
    
    const wSubjectRef = React.useRef();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [state, setState] = React.useState({
        wType : "일반",  // 기본 
        wSubject : "",  // 수정내용
        wContent : "",  // 수정내용       
        wId : "moonjong",    // 로그인 아이디 자동 등록
        wName : "문선종"     // 로그인 이름 자동 등록
    });


  // 글목록 클릭 이벤트
    const onClickList=(e)=>{
        e.preventDefault();
        navigate('/sub12NoticeBoardList');
    }


    // 글분류 타입 공지, 일번 온체인지 이벤트
    const onChangewType=(e)=>{
        setState({
            ...state,
            wType: e.target.value
        })
    }


    // 글제목 입력
    const onChangewSubject=(e)=>{
        setState({
            ...state,
            wSubject: e.target.value
        })
    }
    
    // 글내용 입력
    const onChangewContent=(e)=>{
        setState({
            ...state,
            wContent: e.target.value
        })
    }

    // 폼전송
    const onSubmitWrite=(e)=>{
        e.preventDefault();

        // 폼데이터 생성
        // axios() 전송
        // 성공1 실패 0

        // 데이터 서버에 전송 axios()
        // 데이터 수정 완료 1  실패 0
        const formData = new FormData();
        formData.append('wType', state.wType);
        formData.append('wSubject', state.wSubject);
        formData.append('wContent', state.wContent);
        formData.append('wId', state.wId);
        formData.append('wName', state.wName);

        axios({
            url:'/hongo/notice_table_insert.php',
            method: 'POST',
            data: formData
        })
        .then((res)=>{
            console.log( res.data )
            if(res.status===200){
               if(res.data===1) {
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글쓰기 성공',
                        isOpen: true,
                        isYesNo: false
                    }))

                    setState({
                        ...state,
                        wType : "일반",
                        wSubject : "",
                        wContent : "",
                        wId : "moonjong",
                        wName : "문선종"
                    })

                    // wSubjectRef.current.focus();
                    navigate('/sub12NoticeBoardList');
               }
               else{
                    dispatch(confirmModalAction({
                        메시지: '게시판 공지사항 글쓰기 실폐',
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

    return(
        <main id="sub12NoticeBoardWrite" className="sub">
            <section id="section1">
                <div className="container">
                    <div className="title">
                        <h2>공지사항</h2>
                    </div>
                    <form onSubmit={onSubmitWrite}>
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
                                            <h3>
                                                <input 
                                                    type="text" 
                                                    name="wSubject"
                                                    id="wSubject"
                                                    value={state.wSubject}
                                                    onChange={onChangewSubject}
                                                    ref={wSubjectRef}
                                                />
                                            </h3>
                                        </li>
                                        <li className="row row2">
                                            <span>
                                                <label>
                                                    <input 
                                                        type="radio" 
                                                        name="wType" 
                                                        id="notice" 
                                                        value='공지'
                                                        checked={state.wType==='공지'} 
                                                        onChange={onChangewType}
                                                    /><strong>공지</strong>
                                                </label>
                                                <label>
                                                    <input 
                                                        type="radio" 
                                                        name="wType" 
                                                        id="general" 
                                                        value='일반'
                                                        checked={state.wType==='일반'}
                                                        onChange={onChangewType}
                                                    /><strong>일반</strong>
                                                </label>
                                            </span>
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
                                    </div>
                                    <div className="right">
                                        <button type="submit">저장하기</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>    
        </main>
    )
}