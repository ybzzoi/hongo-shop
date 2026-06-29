-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- 생성 시간: 25-08-22 11:17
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
-- 테이블 구조 `delivery_table`
--

CREATE TABLE `delivery_table` (
  `idx` int NOT NULL COMMENT '인덱스',
  `userId` varchar(16) COLLATE utf8mb4_general_ci NOT NULL COMMENT '아이디',
  `deliveryName` varchar(50) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이름',
  `deliveryHp` varchar(13) COLLATE utf8mb4_general_ci NOT NULL COMMENT '받는분휴대폰',
  `deliveryDefault` tinyint(1) NOT NULL DEFAULT '0' COMMENT '기본배송지',
  `deliveryYochung` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL COMMENT '배송시요청사항',
  `deliveryPost` varchar(5) COLLATE utf8mb4_general_ci NOT NULL COMMENT '우편번호',
  `deliveryAddress1` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '주소1',
  `deliveryAddress2` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '주소2',
  `deliveryDate` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일',
  `deliveryDateUpdate` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일',
  `deliveryDel` tinyint(1) NOT NULL DEFAULT '0' COMMENT '삭제'
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='배송지';

MyISAM => InnoDB
--
-- 테이블의 덤프 데이터 `delivery_table`
--

INSERT INTO `delivery_table` (`idx`, `userId`, `deliveryHp`, `deliveryDefault`, `deliveryYochung`, `deliveryPost`, `deliveryAddress1`, `deliveryAddress2`, `deliveryDate`, `deliveryDateUpdate`, `deliveryDel`) VALUES
(1, 'moonjong', '010-7942-5305', 0, '문앞에 두세요', '12345', '서울시 서초구 서초동(서초빌딩)', '1303호 그린아트', '2025-08-22 02:13:46', '2025-08-22 02:13:46', 0),
(2, 'moonjong', '010-348-6441', 0, '경비실 두세요^^', '7890', '경기도 고양시 일산서구 주엽동(강선마을)', '1408동 205호', '2025-08-22 02:15:38', '2025-08-22 02:15:38', 0),
(3, 'moonjong', '010-7942-1234', 0, '현관 문앞에 두세요^^\r\n더운데\r\n수고하세요', '34567', '경기도 고양시 가좌동 가좌마을 ', '301동 1303호', '2025-08-22 02:17:16', '2025-08-22 02:17:16', 0);

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `delivery_table`
--
ALTER TABLE `delivery_table`
  ADD PRIMARY KEY (`idx`),
  ADD KEY `userId` (`userId`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `delivery_table`
--
ALTER TABLE `delivery_table`
  MODIFY `idx` int NOT NULL AUTO_INCREMENT COMMENT '인덱스', AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
