<?
    $DB1 = 'localhost';
    $DB2 = 'moonjong7';
    $DB3 = 'anstjswhd0105#';
    $DB4 = 'moonjong7';
    $CONN = mysqli_connect($DB1, $DB2, $DB3, $DB4);

    $userId = $_POST['userId'];
    $idx = $_POST['idx'];

    $SQL = "UPDATE `delivery_table` 
            SET    deliveryDel=1
            WHERE  userId='$userId' AND idx='$idx'
            ";
    $RES = mysqli_query($CONN, $SQL);

    if($RES){
        echo 1;
    }
    else{
        echo 0;
    }

?>