<?
    // 1. 권한접속 함수
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105';
    $DB4 = 'moonjong7';
    $conn = mysqli_connect($DB1, $DB2, $DB3, $DB4);


    // 2. 입력 sql
    $sql = "INSERT INTO email_list_table (email) VALUES 
                ('ggoggodak1@naver.com'),
                ('ggoggodak2@naver.com'),
                ('ggoggodak3@naver.com'),
                ('ggoggodak4@naver.com'),
                ('ggoggodak5@naver.com')
            ";
    

    // 3. 입력 sql 쿼리 실행문 
    $res = mysqli_query($conn, $sql);

    if($res){
        echo "저장완료!";
    }
    else{
        echo "저장실패!";
    }


?>