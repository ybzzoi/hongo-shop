<?
    // 1. 권한접속 함수
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $conn = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    if($conn){
        echo "접속완료!";
    }
    else{
        echo "접속실패!";
    }


    // 2. 입력 sql
    $user_email1 = 'sarang1@gmail.com';
    $user_email2 = 'sarang2@gmail.com';
    $user_email3 = 'sarang3@gmail.com';
    $user_email4 = 'sarang41@gmail.com';
    $user_email5 = 'sarang5@gmail.com';
    $user_email6 = 'sarang6@gmail.com';
    $user_email7 = 'sarang7@gmail.com';

    $sql = "INSERT INTO email_list_table (email) VALUES 
                ('$user_email1'),
                ('$user_email2'),
                ('$user_email3'),
                ('$user_email4'),
                ('$user_email5'),
                ('$user_email6'),
                ('$user_email7')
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