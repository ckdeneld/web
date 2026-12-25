/*audioファイルのidを配列にする*/

extal_comment = [];
extal_comment[0] = "tori";
extal_comment[1] = "extal1";
extal_comment[2] = "extal2";
extal_comment[3] = "extal3";
extal_comment[4] = "extal4";
extal_comment[5] = "extal5";
extal_comment[6] = "extal6";
extal_comment[7] = "extal7";
extal_comment[8] = "extal8";

/*上記配列から一つをランダムに選んで再生する関数*/

function game_comments(){

var extal_num = Math.floor(Math.random()*extal_comment.length);
var extal_message = extal_comment[extal_num];

document.getElementById(extal_message).play();

}

/*上記関数を12%の確率で実行する関数*/

function comment_move(){
  var tenrate = Math.floor(Math.random()*(100-0)+0);
    if(tenrate <= 12){
      game_comments();
  }
}
