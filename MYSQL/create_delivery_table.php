<?

    // 직접실행 http://moonjong7.dothome.co.kr/hongo/create_delivery_table.php
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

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
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='배송지'";

   $RES = mysqli_query($CONN, $SQL);
     
    // 응답
    if($RES){
        echo "<h2>배송지 생성 성공!!!!</h2>";
    }
    else{
        echo "<h2>배송지 생성 실패!!!!</h2>";
    }

?>