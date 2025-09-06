let userSeq= [];
let gameSeq= [];
body = document.querySelector("body");
let para = document.querySelector("p");
let started = false;
let level = 0;
let colors=["red","orange","blue","purple"];
h4 = document.querySelector("h4");

document.addEventListener("keypress", function(event){
    if(started == false) {
    started = true;
    levelUp();
    }
});


function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
};

function levelUp() {
    userSeq = [];
    level++;
    para.innerText = `level ${level}`;
    randIdx = Math.floor(Math.random()*3);
    randColor = colors[randIdx];
    lightBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(lightBtn);
};

function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}


highest = 0;
function highScore() {
    if(gameSeq.length > highest) {
        highest = gameSeq.length;
        h4.innerText = `highscore : ${highest}`;
    }
}


function checkAns(idx) {
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length)
        setTimeout(levelUp, 1000);
    }
    else {
        para.innerHTML = `Game over! <b>your score was ${level}</b> Press any key to restart`;
        highScore();
        reset();
        body.classList.add("red-screen");
        setTimeout(function() {
            body.classList.remove("red-screen");
        },200);
    }
}

function btnPress() {
    console.log(this);
    btnFlash(this);
    userColor = this.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}


let allBtns = document.querySelectorAll(".lights");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

