<?
    // 1.서버이름  2.아이디  3.비밀번호  4 데이터베이스이름
    // 네트워크에서 데이터베이스 접속(Connection) 함수  mysqli_connect()
    // 로그인 사용권한
    $conn = mysqli_connect('localhost', 'moonjong7', 'anstjswhd0105#', 'moonjong7');

    if($conn){
        echo '<h1>데이터베이스 접속 성공!!!</h1>';  // echo  '메시지'
    }
    else{
        echo '<h1>데이터베이스 접속 실패!!!</h1>';
    }


    // 2. 데이터 저장

?>