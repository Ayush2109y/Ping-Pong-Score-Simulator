const input = document.querySelector("#rating");
let max = parseInt(input.value),s1=0,s2=0,gameOver=false;
const score = document.querySelector("#score");
const btn1 = document.querySelector("#p1");
const btn2 = document.querySelector("#p2");
const resetButton = document.querySelector("#r");
const r = document.querySelector("#result");


let inc = function(e) {
    if(gameOver || input.value=="") return;
    max = parseInt(input.value);
    e.preventDefault();
    if(this==btn1) s1++;
    else s2++;
    if(Math.max(s1,s2) >= max) result();
    score.innerText = `${s1} to ${s2}`;
};

function result() {
    gameOver = true;
    let w;
    if(s1>s2) w = 1;
    else w = 2;
    console.log(w);
    r.innerText = `Result: Player ${w} Wins`;
}


function reset(clear) {
    s1 = 0;
    s2 = 0;
    max = NaN;
    gameOver = false;
    score.innerText = "0 to 0";
    r.innerText = "Result :";
    if(clear) input.value = "";
}


resetButton.addEventListener("click",() => reset(true));
input.addEventListener("change",() => reset(false));
btn1.addEventListener("click",inc);
btn2.addEventListener("click",inc);


//input.addEventListener('keydown',()=>console.log("KEYDOWN"));
//input.addEventListener('keypress',()=>console.log("KEYPRESS"));
