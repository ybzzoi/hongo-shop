import React from 'react';
import './scss/ConfirmModalComponent.scss';
import { useDispatch, useSelector } from 'react-redux';
import { confirmModalAction, confirmModalYesNoAction } from '../../store/confirmModal';

export default function ConfirmModalComponent(props) {

    const 컨펌모달 = useSelector((state)=>state.confirmModal);
    const dispatch = useDispatch();

    const onClickConfirmModalClose=(e)=>{
        e.preventDefault();
        const obj = {
            메시지: '',
            isOpen: false,
            isYesNo: false
        }
        dispatch(confirmModalAction(obj));
    }

    // 예 클릭 이벤트
    const onClickYes=(e)=>{
        e.preventDefault()
        
        dispatch(confirmModalYesNoAction(true)) // 예(YES) 응답

        const obj = {
            메시지: '',
            isOpen: false,  // 모달 열기
            isYesNo: false, // 예 / 아니오 버튼
        }
        dispatch(confirmModalAction(obj)) // 컨펌 모달 닫기
    }

    // 아니오 클릭 이벤트
    const onClickNo=(e)=>{
        e.preventDefault()
        
        dispatch(confirmModalYesNoAction(false)) // 아니오(NO) 응답

        const obj = {
            메시지: '',
            isOpen: false,  // 모달 열기
            isYesNo: false, // 예 / 아니오 버튼
        }
        dispatch(confirmModalAction(obj)) // 컨펌 모달 닫기     
    }

    return (
        <div id='confirmModal'>
            <div className="container">
                <div className="content">
                    <div className="message-box">
                        <p>{컨펌모달.메시지}</p>
                    </div>
                    <div className="button-box">
                    {
                       컨펌모달.isYesNo===false ? 
                        <div className="btn1">
                            <button onClick={onClickConfirmModalClose}>확인</button>
                        </div>
                        :
                        <div className="btn2">
                            <button onClick={onClickYes}>예</button>
                            <button onClick={onClickNo}>아니오</button>
                        </div> 
                    }                                               
                    </div>
                </div>
            </div>
        </div>
    );
}
