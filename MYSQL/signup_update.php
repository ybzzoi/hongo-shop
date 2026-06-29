<?
    include_once('./header.php');

    // 리액트에서 보내온 수정할 변수 가져오기
    $userId         = $_POST['userId'];  // 조건에 맞는 아이디에 해당하는 데이터 수정
    $userName       = $_POST['userName'];
    $userEmail      = $_POST['userEmail'];
    $userHp         = $_POST['userHp'];
    $userAddress    = $_POST['userAddress'];
    $userGender     = $_POST['userGender'];
    $userBirth      = $_POST['userBirth'];

    // 수정 UPDATE
    $SQL = "UPDATE `signup_table` 
            SET    userName='$userName', userEmail='$userEmail' , userHp='$userHp', userAddress='$userAddress', userGender='$userGender', userBirth='$userBirth' 
            WHERE  userId='$userId'
            ";
    $RES = mysqli_query($CONN, $SQL);     // 쿼리


    
    // 응답 1, 0
    if($RES){
        echo 1;  // 수정 성공
    }
    else{
        echo 0;  // 수정 실패
    }

?>