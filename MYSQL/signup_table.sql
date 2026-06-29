-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- 생성 시간: 25-08-18 17:09
-- 서버 버전: 8.0.41
-- PHP 버전: 8.2.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 데이터베이스: `moonjong7`
--

-- --------------------------------------------------------

--
-- 회원강비 테이블 구조 `signup_table`
--

CREATE TABLE `signup_table` (
  `idx` int NOT NULL COMMENT PRIMARY KEY  AUTO_INCREMENT 'idx',
  `userId` varchar(16) COLLATE utf8mb4_general_ci NOT NULL COMMENT '아이디',
  `userPw` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '비밀번호',
  `userName` varchar(100) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이름',
  `userEmail` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이메일',
  `userHp` varchar(13) COLLATE utf8mb4_general_ci NOT NULL COMMENT '휴대폰',
  `userAddress` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '주소',
  `userGender` varchar(4) COLLATE utf8mb4_general_ci NOT NULL COMMENT '상뱔',
  `userBirth` varchar(11) COLLATE utf8mb4_general_ci NOT NULL COMMENT '생년월일',
  `userService` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이용약관동의',
  `dateAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일'
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='회원가입 테이블';

---
--- 배송지 테이블 구조  `delivery_table`
---

  $SQL = "CREATE TABLE `delivery_table` (
      `idx`                 INT NOT NULL AUTO_INCREMENT PRIMARY KEY COMMENT '인덱스',
      `userId`              VARCHAR(16) NOT NULL COMMENT '아이디',
      `deliveryHp`          VARCHAR(13) NOT NULL COMMENT '받는분휴대폰',
      `deliveryDefault`     TINYINT(1) NOT NULL  DEFAULT '0'  COMMENT '기본배송지',
      `deliveryYochung`     VARCHAR(100) NULL COMMENT '배송시요청사항',
      `deliveryPost`        VARCHAR(5) NOT NULL COMMENT '우편번호',
      `deliveryAddress1`    VARCHAR(250) NOT NULL COMMENT '주소1',
      `deliveryAddress2`    VARCHAR(250) NOT NULL COMMENT '주소2',
      `deliveryDate`        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일',
      `deliveryDateUpdate`  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일',
      `deliveryDel`         TINYINT(1) NOT NULL DEFAULT '0' COMMENT '삭제',
      FOREIGN KEY(userId)   REFERENCES signup_table(userId)
  ) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='배송지'";

  $RES = mysqli_query($CONN, $SQL);
    


--
-- 테이블의 덤프 데이터 `signup_table`
--

INSERT INTO `signup_table` (`idx`, `userId`, `userPw`, `userName`, `userEmail`, `userHp`, `userAddress`, `userGender`, `userBirth`, `userService`, `dateAt`) VALUES
(40, 'yhjyws18', '$2y$10$aSc7uOUqEm6rz5hnoObJ4OEyui7QjNkhFQUWR5x7GaiEp5Yd3Requ', '유현지', 'yhjyws1818@naver.com', '0-0-2', '06129 서울 강남구 강남대로96길 5 (역삼동) 503호', '여자', '2001-07-18', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-13 01:54:37'),
(41, 'namganggang912', '$2y$10$miAAvFg167bgCQMVDCWgGO6IGiez.lulEKeWBHgJ2.pBMYKyuzs5.', '남예준', 'gang912@naver.com', '0-9-3', '08557 서울 금천구 독산로78길 4-1 (독산동, 롯데블루빌) 503호', '남자', '2001-09-12', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-13 02:19:33'),
(6, 'moonjong', '$2y$10$cLHIzp6nFiQRGDmOsYjsF.BfXgeV6IozvgEDjuD.gmEONHgIsbgji', '이순신', 'monseonjong@naver.com', '010-7942-5305', '06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호', '여자', '2010-9-29', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 03:58:48'),
(7, 'kimnano5', '$2y$10$v9pESL1ksQX9rSOKF2YGQOADEHfLPW8UmMBWpS05CfkoOtyvobXuW', '김나노', 'nano_5@catluv.com', '01023546875', 'null null', '남자', '1980-03-13', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:04:59'),
(10, 'gksthf3333', '$2y$10$3sQat0HAbcoDMonLFeL8l.B8oE2H3W12WSnd6.Kd4gHxw.iE7Kw2m', '송한아', 'gkshtd3333@naver.com', '01012345123', '05831 서울 송파구 동남로 99 (가락동) 123 123gh', '선택안함', '1999-11-11', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:05:06'),
(11, 'hkr6513', '$2y$10$K237NCifdwa5rF1EFIMb0u7eA8POfokkFrajpxLC0XB0sJJ1txTee', '홍규린', 'kyur2n1126@naver.com', '01049580615', '10239 경기 고양시 일산서구 일현로 140 (탄현동, 큰마을대림,현대아파트) 120동', '여자', '2001-11-26', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:05:24'),
(14, 'gksthf3333', '$2y$10$WwhQRw8PGv6sWGb8VVZ5/e1U22tXZNpCSBNGHeNqG7cFleah/H.Rq', '송한아', 'gkshtd3333@naver.com', '01012345123', '05831 서울 송파구 동남로 99 (가락동) 123 123gh', '선택안함', '1999-11-11', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:06:42'),
(16, 'chochoyeb', '$2y$10$SG5Fus6arrFT.wEZq5BBz.7wt6lLzEaKwiKCOpukb.9ZO088GMyra', '최예빈', 'emaillu@naver.com', '01037854538', '02592 서울 동대문구 서울시립대로 5 (답십리동, 신답극동아파트) 301-2201', '여자', '1999-02-12', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:12:00'),
(18, 'kimnano5', '$2y$10$xuFYnqpFu39dc5eVJHne4ucgywLt5Xjis/BIKAaGaust.mn8WaIum', '도레미', 'emaillu@naver.com', '01023546875', 'null null', '남자', '1980-03-13', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:13:30'),
(19, 'hkr6513', '$2y$10$rFUjr1XVMQ8BZdujhTYiIO4jRm5naRxGV2c5mueFtQCpR2gxG4VXy', '홍규린', 'kyur2n1126@naver.com', '01049580615', '10239 경기 고양시 일산서구 일현로 140 (탄현동, 큰마을대림,현대아파트) 120동', '여자', '2001-11-26', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 04:13:53');

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `signup_table`
--
ALTER TABLE `signup_table`
  ADD PRIMARY KEY (`idx`),
  ADD KEY `userId` (`userId`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `signup_table`
--
ALTER TABLE `signup_table`
  MODIFY `idx` int NOT NULL AUTO_INCREMENT COMMENT 'idx', AUTO_INCREMENT=42;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
