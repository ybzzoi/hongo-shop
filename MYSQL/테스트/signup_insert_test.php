<?
    // 닷홈 ftp 업로드 직접 접속 테스트
    // http://moonjong7.dothome.co.kr/hongo/signup_insert_test.php
    // signup_insert_test.php    
    // DB접속(열기)    
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    // 테이블에 저장할 회원가입 데이터
    $userId         = 'moonjong';
    $userPw         = password_hash('moonjong123', PASSWORD_DEFAULT);  // 암호화 => 패스워드_해시 함수(비밀번호, 패스워드_디폴트)
    $userName       = '이순신';
    $userEmail      = 'monseonjong@naver.com';
    $userHp         = '010-7942-5305';
    $userAddress    = '06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호';
    $userGender     = '여자';
    $userBirth      = '2010-9-29';
    $userService    = '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)';

    // 테이블에 삽입
    $SQL = "INSERT INTO `signup_table` (`userId`, `userPw`, `userName`, `userEmail`, `userHp`, `userAddress`, `userGender`, `userBirth`, `userService`)                  
            VALUES ('moonjong', 'moonjong123', '이순신', 'moonjong@naver.com', '010-7942-6441', '06779 서울 서초구 강남대로 52-2 (양재동) 1408동 205호', '남자', '1970-09-29', '이용약관 동의(필수),개인정보 수집∙이용 동의(필수),마케팅 광고 활용을 위한 수집 및 이용 동의(선택),무료배송, 할인쿠폰 등 혜택/정보 수신 동의(선택),SNS,이메일,본인은 만 14세 이상입니다.(필수)')";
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