-- 관리자 http://moonjong7.dothome.co.kr/myadmin

-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- 생성 시간: 25-08-11 11:36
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
-- 테이블 구조 `signup_table`
--

CREATE TABLE `signup_table` (
  `idx` int NOT NULL COMMENT 'idx',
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

--
-- 테이블의 덤프 데이터 `signup_table`
--

INSERT INTO `signup_table` (`idx`, `userId`, `userPw`, `userName`, `userEmail`, `userHp`, `userAddress`, `userGender`, `userBirth`, `userService`, `dateAt`) VALUES
(1, 'moonjong', 'moonjong123', '이순신', 'moonjong@naver.com', '010-7942-6441', '06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호', '남자', '1970-09-29', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)', '2025-08-11 02:12:45');

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `signup_table`
--
ALTER TABLE `signup_table`
  ADD PRIMARY KEY (`idx`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `signup_table`
--
ALTER TABLE `signup_table`
  MODIFY `idx` int NOT NULL AUTO_INCREMENT COMMENT 'idx', AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
