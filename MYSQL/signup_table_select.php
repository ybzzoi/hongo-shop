<?
    // signup_table_select.php
    include_once('./header.php');

    $userId = $_POST['userId'];

    $SQL = "SELECT * FROM `signup_table` WHERE userId='$userId'";
    $RES = mysqli_query($CONN, $SQL);

    if(mysqli_num_rows($RES)>=1){

        $item = mysqli_fetch_array($RES);
              
        $arr = [
            '아이디'    => $item['userId'],        // 아이디
            '비밀번호'  => $item['userPw'],    // 비밀번호
            '이름'      => $item['userName'],        // 이름
            '이메일'    => $item['userEmail'],      // 이메일
            '휴대폰'    => $item['userHp'],      // 휴대폰 => 숫자
            '주소'      => $item['userAddress'],        // 주소  => 주소1, 주소2
            '성별'      => $item['userGender'],        // 성별
            '생년월일'  => $item['userBirth']     // 생년월일 => 생년(숫자)생월(숫자)생일(숫자)
        ];
        echo json_encode($arr, JSON_UNESCAPED_UNICODE);  // JSON 데이터 만들기
              
    }
    else{
        echo 0;  // 아이디가 다른경우 => 회원가입이 안된사람
    }

?>