let userSeq= [];
let gameSeq= [];
body = document.querySelector("body");
let para = document.querySelector("p");
let started = false;
let level = 0;
let colors=["red","orange","blue","purple"];
h4 = document.querySelector("h4");

document.addEventListener("keypress", function(){
    if(started == false) {
    started = true;
    levelUp();
    }
});


function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
};

function userFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
};

function levelUp() {
    // userSeq = [];
    level++;
    para.innerText = `level ${level}`;
    randIdx = Math.floor(Math.random()*3);
    randColor = colors[randIdx];
    lightBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(lightBtn);
};

// function reset() {
//     started = false;
//     userSeq = [];
//     gameSeq = [];
//     level = 0;
// }


// highest = 0;
// function highScore() {
//     if(gameSeq.length > highest) {
//         highest = gameSeq.length;
//         h4.innerText = `highscore : ${highest}`;
//     }
// }


function checkAns() {
    idx = level - 1;
    if(userSeq[idx] == gameSeq[idx]){
        console.log("same value");
    }
    else {
        para.innerHTML = `Game over! <b>your score was ${level}</b> Press any key to restart`;
        // highScore();
        // reset();
        // body.classList.add("red-screen");
        // setTimeout(function() {
        //     body.classList.remove("red-screen");
        // },200);
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);
    // console.log(this);
    // btnFlash(this);
    userColor = btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns();
}


let allBtns = document.querySelectorAll(".lights");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

