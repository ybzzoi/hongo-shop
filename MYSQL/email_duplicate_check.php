<?
    include_once('./header.php');

    // 중복검사
    $userEmail = $_POST['userEmail'];

    $SQL = "SELECT userEmail FROM `signup_table` WHERE userEmail='$userEmail'";
    $RES = mysqli_query($CONN, $SQL);

    if(mysqli_num_rows($RES)>=1){        
        echo 1;
    }
    else{
        echo 0;
    }
?>