-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- 생성 시간: 25-07-16 15:10
-- 서버 버전: 8.0.41
-- PHP 버전: 8.2.28
-- 주석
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
-- 테이블 구조 `email_list_table`
--

CREATE TABLE `email_list_table` (
  `idx` int NOT NULL COMMENT '자동 증가 번호',
  `email` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이메일'
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='이메일 목록 테이블';

--
-- 테이블의 덤프 데이터 `email_list_table`
--

INSERT INTO `email_list_table` (`idx`, `email`) VALUES
(1, 'moonseonjong@naver.com'),
(3, 'moonjong@yahoo.co.kr');

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `email_list_table`
--
ALTER TABLE `email_list_table`
  ADD PRIMARY KEY (`idx`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `email_list_table`
--
ALTER TABLE `email_list_table`
  MODIFY `idx` int NOT NULL AUTO_INCREMENT COMMENT '자동 증가 번호', AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
