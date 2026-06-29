<?
    // 1. DB 권한 설정 인가 인증
    
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);


    // 2. 게시판 공지사항 테이블에 저장할 리액트 폼 데이터
    $wType    = $_POST['wType'];    
    $wSubject = str_replace("'", "\'", $_POST['wSubject']);  // ' 홑따옴표 \' 이스케이프 처리 replace
    $wContent = str_replace("'", "\'", $_POST['wContent']);  // ' 홑따옴표 \' 이스케이프 처리 replace
    $wId      = $_POST['wId'];
    $wName    = $_POST['wName'];


    // 3. 테이블에 삽입
    $SQL = "INSERT INTO notice_table (wType, wSubject, wContent, wId, wName)                  
            VALUES ('$wType', '$wSubject', '$wContent', '$wId', '$wName')
           ";
    $RES = mysqli_query($CONN, $SQL);

    if($RES){
        echo 1;  // 성공 메시지 숫자 1
    }
    else {
        echo 0;  // 실패 메시지 숫자 0
    }


?>