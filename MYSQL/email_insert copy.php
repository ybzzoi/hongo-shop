<?

    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);


    // 리액트  POST 방식 전송 데이터 변수
    $userEmail = $_POST['userEmail'];

    // SQL 입력
    $SQL = "INSERT INTO email_list_table (email) VALUES ('$userEmail')";
    $RES = mysqli_query($CONN, $SQL);

    // JSON 응답
    if($RES){
        $ARR_DATA = Array("이메일" => $userEmail);        
        echo json_encode($ARR_DATA, JSON_UNESCAPED_UNICODE);
    }
    else{
        echo '이메일을 확인하고 다시 시도해주세요';
    }

?>