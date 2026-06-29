<?
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    $idx = $_POST['idx'];

    // // 삭제 DELETE 완전삭제
    // $SQL = "DELETE FROM notice_table 
    //         WHERE idx='$idx'
    //         ";
    // 수정 UPDATE wDel = 1로 변경
    $SQL = "UPDATE `notice_table` 
            SET    wDel=1
            WHERE  idx='$idx'
            ";
    $RES = mysqli_query($CONN, $SQL);

    if($RES){
        echo 1;
    }
    else{
        echo 0;
    }

?>