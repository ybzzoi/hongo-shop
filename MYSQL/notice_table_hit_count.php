<?
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    // 리액트에서 보내온 수정할 변수 가져오기
    $idx       = $_POST['idx'];
    

    // 수정 UPDATE
    $SQL = "UPDATE `notice_table` 
            SET    wHit = wHit + 1
            WHERE  idx='$idx'
            ";
    $RES = mysqli_query($CONN, $SQL);     // 쿼리


    
    // 응답
    if($RES){
        echo 1;  // 수정 성공
    }
    else{
        echo 0;  // 수정 실패
    }


?>