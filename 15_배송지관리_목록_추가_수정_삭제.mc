# 15 배송지 관리 목록 추가 수정 삭제

테이블조인(연결) 1 : 다
회원가입테이블 => userId  기본키(Primary key) 로 1개만 존재한는 유일성
배송(예약)지테이블  => userId (다)   조인(Join) 회원가입테이블 => userId(1개)
한사람 아이디로 여러개를 등록

조인(Join)
FOREIGN KEY 포린키(배송지테이블.userId)  REPERENCES 레퍼런스 외래키(회원가입테이블.userId)

1. 배송지 테이블 만들기
딜리버리_테이블  delivery_table
열
idx INT 자동증가번호 AUTO_INCREMENT PRIMARY KEY
userId 아이디 VARCHAR(16) => 회원정보 아이디 참조키(외래키)
deliveryHp 받는분휴대폰  VARCHAR(13)
deliveryDefault 기본배송지  tinyint(1) DEFAULT '0' 숫자 1 또는 0 
deliveryYochung 배송시요청사항 VARCHAR(100)
deliveryPost 우편번호 VARCHAR(5) 
deliveryAddress1 주소1 VARCHAR(250) 
deliveryAddress2 주소2 VARCHAR(250) 
deliveryDate 등록일 timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
deliveryDateUpdate 수정일 timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
FOREIGN KEY(userId)  REPERENCES signup_table(userId)

서버사이드 스크립트 언어 => 테이블생성 php 파일 
create_delivery_table.php


2. 입력테스트



로그인 

마이쿠팡
개인정보확인/수정
최근본상품
위시리스트(찜리스트)
장바구니
주문목록
배송조회
취소
반품
교환
환불
할인쿠폰
1:1문의하기
배송지관리


3. 배송지관리 컴포넌트 라우터구현
배송지목록 컴포넌트   
delivery_select.php
Sub09DeliveryList.jsx


-----------------------------------------------------------
                         [배송지추가버튼]
-----------------------------------------------------------
    idx
    이름 문선종
    기본배송지 색상 빨강표시 아이콘
    주소
    휴대폰
    배송요청
    등록일
    수정일
    [수정버튼] [삭제버튼]
-----------------------------------------------------------
-----------------------------------------------------------
    idx
    이름 문서종
    기본배송지 색상 빨강표시 아이콘
    주소
    휴대폰
    배송요청
    등록일
    수정일
    [수정버튼] [삭제버튼]
-----------------------------------------------------------
                        [배송지추가버튼]
-----------------------------------------------------------                        

배송지추가 컴포넌트
delivery_insert.php
Sub09DeliveryWrite.jsx

userId
deliveryName 
deliveryHp
deliveryDefault
deliveryYochung
deliveryPost
deliveryAddress1
deliveryAddress2




배송지수정 컴포넌트
배송지삭제 