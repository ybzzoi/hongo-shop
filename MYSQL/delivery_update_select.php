<?
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);


    // 리액트 받은 아이디
    $userId = $_POST['userId'];
    $idx = $_POST['idx'];

    $SQL = "SELECT * FROM delivery_table
            WHERE userId='$userId' AND idx='$idx' AND deliveryDel=0
            ";
    $RES = mysqli_query($CONN, $SQL);

    if(mysqli_num_rows($RES)>=1){

        $item = mysqli_fetch_array($RES);
        $arr = [
            'idx' => (int)$item['idx'],
            '아이디' => $item['userId'],
            '이름' => $item['deliveryName'],
            '휴대폰' => $item['deliveryHp'],
            '기본배송지' => (int)$item['deliveryDefault'],
            '배송요청' => $item['deliveryYochung'],
            '우편번호' => $item['deliveryPost'],
            '주소1' => $item['deliveryAddress1'],
            '주소2' => $item['deliveryAddress2'],
            '등록일' => $item['deliveryDate'],
            '수정일' => $item['deliveryDateUpdate']
        ];                     
        echo json_encode($arr, JSON_UNESCAPED_UNICODE);  // JSON 데이터 만들기 {}
              
    }
    else{
        echo 0;  // 배송지 없다.
    }

?>