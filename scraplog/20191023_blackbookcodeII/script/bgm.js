document.addEventListener('click', audioPlay);
function audioPlay() {
  document.getElementById('home_music').play();
  document.removeEventListener('click', audioPlay);
}

select_bgm = [];
select_bgm[0] = "battle_music1";
select_bgm[1] = "battle_music2";
select_bgm[2] = "battle_music3";

function music_start(){

var bgm_num = Math.floor(Math.random()*select_bgm.length);
var bgmin = select_bgm[bgm_num];

document.getElementById(bgmin).play();
document.getElementById('home_music').pause();

}