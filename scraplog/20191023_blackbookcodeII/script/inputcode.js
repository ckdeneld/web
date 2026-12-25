//戦闘開始ボタンを押せない状態にする
window.addEventListener('load', fightdown);
function fightdown(){
document.getElementById("fight").disabled = true;
}
//P1とP2共にデータ入力されたら戦闘開始ボタンを押せる状態にする
function fightup(){
if(document.getElementById("player1_button").disabled && document.getElementById("player2_button").disabled){
document.getElementById("fight").disabled = false;
}
}


//URLを表す正規表現
var urlcheck = new RegExp('http(s)?://([\\w-]+\\.)+[\\w-]+(/[\\w- ./?%&=]*)?','gi');



function player1_datain() {
  var player1_input = document.getElementById("urlcode_1").value;

//URLが入力されたかチェックする。URLでない場合、エラーを返す。
if(urlcheck.test(player1_input)){

document.getElementById("data1").innerHTML = player1_input;

//グローバル変数webcodeに代入
  webcode = player1_input;

codechange();

//ステータス決定。数値は他の関数で参照するのでグローバル変数

  player1_MAXHP = HP;
  player1_HP = HP;
  player1_ATK = ATK;
  player1_DEF = DEF;
  player1_AGI = AGI;
    player1_speed = AGI;

document.getElementById("P1_HP_data").innerHTML = player1_HP;
document.getElementById("P1_ATK_data").innerHTML = player1_ATK;
document.getElementById("P1_DEF_data").innerHTML = player1_DEF;
document.getElementById("P1_AGL_data").innerHTML = player1_AGI;

//入力後、ボタンを押せなくする
document.getElementById("player1_button").disabled = true;
fightup();

}else{
document.getElementById("data1").innerHTML = 'URLを入力してください';
}

}





//以下、プレイヤー1のコピペしてプレイヤー2にしたもの

function player2_datain() {
  var player2_input = document.getElementById("urlcode_2").value;

//URLが入力されたかチェックする。URLでない場合、エラーを返す。
if(urlcheck.test(player2_input)){

document.getElementById("data2").innerHTML = player2_input;

//グローバル変数webcodeに代入
  webcode = player2_input;

codechange();

//ステータス決定。数値は他の関数で参照するのでグローバル変数

  player2_MAXHP = HP;
  player2_HP = HP;
  player2_ATK = ATK;
  player2_DEF = DEF;
  player2_AGI = AGI;
    player2_speed = AGI;

document.getElementById("P2_HP_data").innerHTML = player2_HP;
document.getElementById("P2_ATK_data").innerHTML = player2_ATK;
document.getElementById("P2_DEF_data").innerHTML = player2_DEF;
document.getElementById("P2_AGL_data").innerHTML = player2_AGI;

//入力後、ボタンを押せなくする
document.getElementById("player2_button").disabled = true;
fightup();

}else{
document.getElementById("data2").innerHTML = 'URLを入力してください';
}

}
