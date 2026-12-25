/*以下、バトル制御*/



//プレイヤー1の攻撃関数

          function Player1_turn() {


//効果音
document.getElementById("hit1").play();



/*ダメージ乱数*/
/*Math.random()は0から1未満の乱数*/
/*Math.floor()は小数点切り捨て*/

             var P1Arandomp = Math.floor(Math.random()*(175-75)+75) / 100;
             var P1Arandom = parseFloat(P1Arandomp);



/*ダメージ変数と数値変換。ダメージが1を下回った時の繰り上げ*/

             var P1Dealp = Math.floor(player1_ATK * P1Arandom - player2_DEF);
             var P1Deal = parseFloat(P1Dealp);
            if(P1Deal < 1){
             var P1Deal = 1;
            }



/*ダメージ表示*/

var addlog = document.createTextNode("プレイヤー2に" + P1Deal + "ダメージを与えた！");

document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));

/*ダメージ処理*/

             player2_HP -= P1Deal;



/*攻撃結果表示*/

document.getElementById("P2_HP_data").innerHTML = player2_HP;

          }





//プレイヤー2の攻撃関数

          function Player2_turn() {



//効果音
document.getElementById("hit2").play();



/*ダメージ乱数*/
/*Math.random()は0から1未満の乱数*/
/*Math.floor()は小数点切り捨て*/

             var P2Arandomp = Math.floor(Math.random()*(175-75)+75) / 100;
             var P2Arandom = parseFloat(P2Arandomp);



/*ダメージ変数と数値変換。ダメージが1を下回った時の繰り上げ*/

             var P2Dealp = Math.floor(player2_ATK * P2Arandom - player1_DEF);
             var P2Deal = parseFloat(P2Dealp);
            if(P2Deal < 1){
             var P2Deal = 1;
            }



/*ダメージ表示*/

var addlog = document.createTextNode("プレイヤー1に" + P2Deal + "ダメージを与えた！");

document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));



/*ダメージ処理*/

             player1_HP -= P2Deal;



/*攻撃結果表示*/

document.getElementById("P1_HP_data").innerHTML = player1_HP;

          }





//ターンカウント変数

var Battle_Turn_Count = 0;

//プレイヤーターン関数

          function Battle_turn() {

//ターン数のカウントとターン表示
Battle_Turn_Count ++;
var addlog = document.createTextNode("[" + Battle_Turn_Count + "]");
document.getElementById("DamagePoint").appendChild(addlog);

/*終了判定*/

//引き分け時
            if(Battle_Turn_Count >= 200){
var addlog = document.createTextNode("Draw");
document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));
clearInterval(Battleauto);
//ボイス
document.getElementById("draw_voice").play();

//1P敗北時
            } else if(player1_HP < 1){
var addlog = document.createTextNode("P2WIN");
document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));
clearInterval(Battleauto);
//ボイス
document.getElementById("finish_se").play();
document.getElementById("finish_voice").play();

//2P敗北時
            } else if(player2_HP < 1){
var addlog = document.createTextNode("P1WIN");
document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));
clearInterval(Battleauto);
//ボイス
document.getElementById("finish_se").play();
document.getElementById("finish_voice").play();
            }

/*HPメーター*/

document.getElementById("Player1_HP_gage").max = player1_MAXHP;
document.getElementById("Player1_HP_gage").value = player1_HP;
document.getElementById("Player2_HP_gage").max = player2_MAXHP;
document.getElementById("Player2_HP_gage").value = player2_HP;

/*speed乱数宣言(ランダム関数をプレイヤー毎に作らないと同じ係数になってしまう)*/

             var speedrandomp1 = Math.floor(Math.random()*(95-50)+50) / 100;
             var speedrandomp2 = Math.floor(Math.random()*(95-50)+50) / 100;
             var speedrandom1 = parseFloat(speedrandomp1);
             var speedrandom2 = parseFloat(speedrandomp2);

/*試合中のヤジ(関数自体は別ファイルに記入)*/

comment_move();

/*ターン制御*/

            if(player1_speed > player2_speed){
          Player1_turn();
          player1_speed = player1_speed * speedrandom1;
          player2_speed = player2_AGI;
            } else if(player2_speed > player1_speed){
          Player2_turn();
          player2_speed = player2_speed * speedrandom2;
          player1_speed = player1_AGI;
            } else if(player1_speed = player2_speed){
var addlog = document.createTextNode("互いに隙をうかがっている・・・");
document.getElementById("DamagePoint").appendChild(addlog);
document.getElementById("DamagePoint").appendChild(document.createElement("br"));
          player1_speed = player1_speed * speedrandom1;
          player2_speed = player2_speed * speedrandom2;
            }
          }





//戦闘開始関数

          function Battle_start() {
document.getElementById("start_voice").play();
/*戦闘開始ボタンの二度押し防止*/
document.getElementById("fight").disabled = true;
Battleauto = window.setInterval("Battle_turn()",1000);
}


