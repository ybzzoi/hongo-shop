<?
    include_once('./header.php');

    // 배송지 등록
    $userId             = $_POST['userId'];
    $deliveryName       = $_POST['deliveryName'];
    $deliveryHp         = $_POST['deliveryHp'];
    $deliveryDefault    = $_POST['deliveryDefault'];
    $deliveryYochung    = $_POST['deliveryYochung'];
    $deliveryPost       = $_POST['deliveryPost'];
    $deliveryAddress1   = $_POST['deliveryAddress1'];
    $deliveryAddress2   = $_POST['deliveryAddress2'];

    // 기본배송지 값이 들어오면
    // 내 아이디와 일치한 모든 배송지 값을 0으로 초기화
    if($deliveryDefault==1){
        $SQL = "UPDATE `delivery_table` 
                SET    deliveryDefault=0
                WHERE  userId='$userId'
                ";
        $RES = mysqli_query($CONN, $SQL);     // 쿼리
    }

    // 5. 배송지 테이블에 삽입
    $SQL2 = "INSERT INTO `delivery_table` (`userId`, `deliveryName`, `deliveryHp`, `deliveryDefault`, `deliveryYochung`, `deliveryPost`, `deliveryAddress1`, `deliveryAddress2`)
             VALUES ('$userId', '$deliveryName', '$deliveryHp', '$deliveryDefault', '$deliveryYochung', '$deliveryPost', '$deliveryAddress1', '$deliveryAddress2')
            ";
    $RES2 = mysqli_query($CONN, $SQL2);
    
    if($RES2){
        echo 1;  // 성공 메시지 숫자 1
    }
    else {
        echo 0;  // 실패 메시지 숫자 0
    }

?>