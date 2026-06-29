-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- 생성 시간: 25-08-18 18:07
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
-- 테이블 구조 `notice_table`
--

CREATE TABLE `notice_table` (
  `idx` int NOT NULL COMMENT 'idx',
  `wType` varchar(10) COLLATE utf8mb4_general_ci NOT NULL COMMENT '글구분',
  `wSubject` varchar(250) COLLATE utf8mb4_general_ci NOT NULL COMMENT '글제목',
  `wContent` text COLLATE utf8mb4_general_ci NOT NULL COMMENT '글내용',
  `wId` varchar(16) COLLATE utf8mb4_general_ci NOT NULL COMMENT '아이디',
  `wName` varchar(100) COLLATE utf8mb4_general_ci NOT NULL COMMENT '이름',
  `wDate` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일',
  `wUpdate` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일',
  `wDel` tinyint(1) DEFAULT '0' COMMENT '삭제',
  `wHit` int UNSIGNED DEFAULT '1' COMMENT '조회수'
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='게시판 공지사항';

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `notice_table`
--
ALTER TABLE `notice_table`
  ADD PRIMARY KEY (`idx`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `notice_table`
--
ALTER TABLE `notice_table`
  MODIFY `idx` int NOT NULL AUTO_INCREMENT COMMENT 'idx';
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
