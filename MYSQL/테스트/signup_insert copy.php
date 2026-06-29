<?
    // 닷홈 ftp 업로드 직접 접속 테스트
    // http://moonjong7.dothome.co.kr/hongo/signup_insert.php
    // signup_insert.php    

    // 1. DB접속(열기)    
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    // 2. 테이블에 저장할 회원가입 데이터    
    $userId         = $_POST['userId'];
    $userPw         = password_hash($_POST['userPw'], PASSWORD_DEFAULT);  // 암호화 => 패스워드_해시 함수(비밀번호, 패스워드_디폴트)
    $userName       = $_POST['userName'];
    $userEmail      = $_POST['userEmail'];
    $userHp         = $_POST['userHp'];
    $userAddress    = $_POST['userAddress'];
    $userGender     = $_POST['userGender'];
    $userBirth      = $_POST['userBirth'];
    $userService    = $_POST['userService'];

    // 3. 테이블에 삽입
    $SQL = "INSERT INTO `signup_table` (`userId`, `userPw`, `userName`, `userEmail`, `userHp`, `userAddress`, `userGender`, `userBirth`, `userService`)                  
                       VALUES ('$userId', '$userPw', '$userName', '$userEmail', '$userHp', '$userAddress', '$userGender', '$userBirth', '$userService')
           ";
    $RES = mysqli_query($CONN, $SQL);

    if($RES){
        echo "<h1>".$userName."님! 회원가입 테이블에 삽입 성공 되었습니다.</h1>";
    }
    else {
        echo "<h1>".$userName."님! 회원가입 테이블에 삽입 실패 되었습니다.";
    }

    // 응답데이터
    echo $userId."<br>";
    echo "moonjong123"."<br>"; // 비암호화
    echo $userPw."<br>";          // 암호화(해시함수)
    echo $userName."<br>";
    echo $userEmail."<br>";
    echo $userHp."<br>";
    echo $userAddress."<br>";
    echo $userGender."<br>";
    echo $userBirth."<br>";
    echo $userService."<br>";


?>