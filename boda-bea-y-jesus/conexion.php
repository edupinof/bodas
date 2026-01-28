<?php
function retornarConexion() {
  $con=mysqli_connect("db5009267262.hosting-data.io","dbu2461942","TortillaDePapas","dbs7850978");
  echo 'hola';
  return $con;
}
?>