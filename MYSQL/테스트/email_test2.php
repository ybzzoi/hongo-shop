<?
    $conn = mysqli_connect('localhost','moonjong7','anstjswhd0105#','moonjong7');
    
    if($conn){
        echo "<h2>데이터베이스 접속에 성공했습니다. 축하합니다.</h2>";
    }
    else{
        echo "<h2>데이터베이스 접속에 실패했습니다. 확인하고 다시 시도해주세요</h2>";
    }

    // 이메일 정보 저장하기 insert sql 문
    $user_email = "moonjong@kakao.com";
    $insert_sql = "INSERT INTO email_list_table (email) 
            VALUES ('$user_email')";  // 값 변수는 반드시 작은 인용부호 사용
    
    // 쿼리(query) 함수 실행 (접속권한, $insert_sql)
    $result = mysqli_query($conn, $insert_sql); // 테이블에 저장 실행 완료

    if($result){
        echo "<h1>이메일 정보가 테이블에 저장 되었습니다.^_^</h1>";
    }
    else{
        echo "<h1>이메일 정보가 테이블에 저장 되지않았습니다. 확인하고 다시 시도해주세요*_*</h1>";
    }

?>