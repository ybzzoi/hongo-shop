<?
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    $idx = $_POST['idx'];


    $SQL = "SELECT * FROM notice_table
            WHERE wDel=0 AND idx='$idx'
            ";
    $RES = mysqli_query($CONN, $SQL);
    
    if(mysqli_num_rows($RES)>=1){

        $item = mysqli_fetch_array($RES);
        $arr = [
            'idx'       => $item['idx'],        // 글번호
            'wType'     => $item['wType'],      // 글구분
            'wSubject'  => $item['wSubject'],   // 글제목
            'wContent'  => $item['wContent'],   // 글내용
            'wId'       => $item['wId'],        // 작성자아이디
            'wName'     => $item['wName'],      // 작성자이름
            'wDate'     => $item['wDate'],      // 등록일
            'wUpdate'   => $item['wUpdate'],    // 수정일
            'wDel'      => $item['wDel'],       // 삭제
            'wHit'      => $item['wHit']        // 삭제
        ];
                     
        echo json_encode($arr, JSON_UNESCAPED_UNICODE);  // JSON 데이터 만들기
              
    }
    else{
        echo 0;  // 아이디가 다른경우 => 회원가입이 안된사람
    }

?>