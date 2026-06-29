<?
    include_once('./header.php');

    // 2. 테이블에 저장할 회원가입 데이터   
    //    우편번호, 주소1, 주소2 폼 입력 리액트 회원가입 수정
    $userId         = $_POST['userId'];
    $userPw         = password_hash($_POST['userPw'], PASSWORD_DEFAULT);  // 암호화 => 패스워드_해시 함수(비밀번호, 패스워드_디폴트)
    $userName       = $_POST['userName'];
    $userEmail      = $_POST['userEmail'];
    $userHp         = $_POST['userHp'];
    $userAddress    = $_POST['userAddress'];

    // 리액트 폼 전송 추가 해야함
    $userPost       = $_POST['userPost'];
    $userAddress1   = $_POST['userAddress1'];
    $userAddress2   = $_POST['userAddress2'];

    $userGender     = $_POST['userGender'];
    $userBirth      = $_POST['userBirth'];
    $userService    = $_POST['userService'];

    // 3. 테이블에 삽입
    $SQL = "INSERT INTO `signup_table` (`userId`, `userPw`, `userName`, `userEmail`, `userHp`, `userAddress`, `userGender`, `userBirth`, `userService`)                  
                       VALUES ('$userId', '$userPw', '$userName', '$userEmail', '$userHp', '$userAddress', '$userGender', '$userBirth', '$userService')
           ";
    $RES = mysqli_query($CONN, $SQL);


    // 4. 기본배송지 자동 추가
    if($RES){  
        $userId             = $userId;
        $deliveryName       = $userName;
        $deliveryHp         = $userHp;
        $deliveryDefault    = 1;
        $deliveryYochung    = '문앞에 두세요!';
        $deliveryPost       = $userPost;
        $deliveryAddress1   = $userAddress1;
        $deliveryAddress2   = $userAddress2;

        // 5. 배송지 테이블에 삽입
        $SQL2 = "INSERT INTO `delivery_table` (`userId`, `deliveryName`, `deliveryHp`, `deliveryDefault`, `deliveryYochung`, `deliveryPost`, `deliveryAddress1`, `deliveryAddress2`)
                 VALUES ('$userId', '$deliveryName', '$deliveryHp', '$deliveryDefault', '$deliveryYochung', '$deliveryPost', '$deliveryAddress1', '$deliveryAddress2')
               ";
        $RES2 = mysqli_query($CONN, $SQL2);

    }
    
    if($RES && $RES2){  // 회원가입 등록 완료 && 기본배송지 등록 완료
        echo 1;  // 성공 메시지 숫자 1
    }
    else {
        echo 0;  // 실패 메시지 숫자 0
    }

?>