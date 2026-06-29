<?

    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    // 리액트  POST 방식 전송 데이터 변수
    $userEmail = $_POST['userEmail'];

    $SQL_SELECT = "SELECT * FROM `email_list_table` WHERE email='$userEmail'";
    $RES_SELECT = mysqli_query($CONN, $SQL_SELECT);

    // 이메일 존재하면
    if(mysqli_num_rows($RES_SELECT)>=1){
        echo -1;
    }
    else{
        $SQL = "INSERT INTO email_list_table (email) VALUES ('$userEmail')";
        $RES = mysqli_query($CONN, $SQL);

        // JSON 응답
        if($RES){
            echo 1;
        }
        else{
            echo 0;
        }
    }

?>