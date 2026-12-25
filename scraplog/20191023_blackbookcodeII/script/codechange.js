function codechange() {

//aを数える

var a_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'a'){
        a_sum ++;
    }
}

//bを数える

var b_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'b'){
        b_sum ++;
    }
}

//cを数える

var c_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'c'){
        c_sum ++;
    }
}

//dを数える

var d_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'd'){
        d_sum ++;
    }
}

//eを数える

var e_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'e'){
        e_sum ++;
    }
}

//fを数える

var f_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'f'){
        f_sum ++;
    }
}

//gを数える

var g_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'g'){
        g_sum ++;
    }
}

//hを数える

var h_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'h'){
        h_sum ++;
    }
}

//iを数える

var i_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'i'){
        i_sum ++;
    }
}

//jを数える

var j_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'j'){
        j_sum ++;
    }
}

//kを数える

var k_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'k'){
        k_sum ++;
    }
}

//lを数える

var l_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'l'){
        l_sum ++;
    }
}

//mを数える

var m_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'm'){
        m_sum ++;
    }
}

//nを数える

var n_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'n'){
        n_sum ++;
    }
}

//oを数える

var o_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'o'){
        o_sum ++;
    }
}

//pを数える

var p_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'p'){
        p_sum ++;
    }
}

//qを数える

var q_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'q'){
        q_sum ++;
    }
}

//rを数える

var r_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'r'){
        r_sum ++;
    }
}

//sを数える

var s_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 's'){
        s_sum ++;
    }
}

//tを数える

var t_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 't'){
        t_sum ++;
    }
}

//uを数える

var u_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'u'){
        u_sum ++;
    }
}

//vを数える

var v_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'v'){
        v_sum ++;
    }
}

//wを数える

var w_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'w'){
        w_sum ++;
    }
}

//xを数える

var x_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'x'){
        x_sum ++;
    }
}

//yを数える

var y_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'y'){
        y_sum ++;
    }
}

//zを数える

var z_sum = 0;

for (var i = 0; i < webcode.length; i++){
    if (webcode[i] == 'z'){
        z_sum ++;
    }
}





//文字係数

var a_fact = 27;
var b_fact = 15;
var c_fact = 35;
var d_fact = 85;
var e_fact = 73;
var f_fact = 41;
var g_fact = 52;
var h_fact = 92;
var i_fact = 63;
var j_fact = 12;
var k_fact = 74;
var l_fact = 26;
var m_fact = 16;
var n_fact = 20;
var o_fact = 78;
var p_fact = 90;
var q_fact = 11;
var r_fact = 81;
var s_fact = 47;
var t_fact = 59;
var u_fact = 13;
var v_fact = 76;
var w_fact = 34;
var x_fact = 55;
var y_fact = 61;
var z_fact = 44;



//コード生成

var calculate_code = a_sum * a_fact + b_sum * b_fact + c_sum * c_fact + d_sum * d_fact + e_sum * e_fact + f_sum * f_fact + g_sum * g_fact + h_sum * h_fact + i_sum * i_fact + j_sum * j_fact + k_sum * k_fact + l_sum * l_fact + m_sum * m_fact + n_sum * n_fact + o_sum * o_fact + p_sum * p_fact + q_sum * q_fact + r_sum * r_fact + s_sum * s_fact + t_sum * t_fact + u_sum * u_fact + v_sum * v_fact + w_sum * w_fact + x_sum * x_fact + y_sum * y_fact + z_sum * z_fact;



//コードを元にステータス生成

var HP_L = calculate_code % 9 * 100;
var HP_M = calculate_code % 19 * 10;
var HP_S = calculate_code % 20 * 1;

var ATK_L = calculate_code % 15 * 10;
var ATK_S = calculate_code % 40 * 1;

var DEF_L = calculate_code % 11 * 10;
var DEF_S = calculate_code % 60 * 1;

var AGI_P = calculate_code % 101;

//生成したステータスをグローバル変数に格納

HP = HP_L + HP_M + HP_S;
ATK = ATK_L + ATK_S;
DEF = DEF_L + DEF_S;
AGI = AGI_P;

}


