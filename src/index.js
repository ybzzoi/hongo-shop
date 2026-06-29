import React from 'react';
import ReactDOM from 'react-dom/client';
import WrapComponent from './components/WrapComponent.jsx';
import {BrowserRouter} from 'react-router-dom';

// 리덕스 상태관리
import {Provider} from 'react-redux'; // 2-1 공급자
import {configureStore} from '@reduxjs/toolkit'; // 2-2 상점 생성
import viewProduct from './store/viewProduct.js';
import wishList from './store/wishList.js';
import confirmModal from './store/confirmModal.js';
import mainModal from './store/mainModal.js';
import {CookiesProvider} from 'react-cookie';  // 쿠키 프로바이더 컴포넌트
import cart from './store/cart.js';
import daumPostcode from './store/daumPostcode.js';
import signIn from './store/signIn.js';
import signupUpdate from './store/signupUpdate.js';

// 스토어생성
let store =  configureStore({
    reducer : {
        viewProduct,
        wishList,
        confirmModal,
        mainModal,
        cart,
        daumPostcode,
        signIn,
        signupUpdate
    }
}) // 컨피규어스토어() 훅 리덕스툴킷 import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Provider store={store}>
            <CookiesProvider>
                <React.StrictMode>
                    <WrapComponent />
                </React.StrictMode>
            </CookiesProvider>
        </Provider>
    </BrowserRouter>
);