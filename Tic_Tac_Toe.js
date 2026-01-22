let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".resetBtn");
let newBtn = document.querySelector(".newBtn");
let winMsg = document.querySelector(".winningMsg");
let winPage = document.querySelector(".winningPage");
winPage.classList.add("hide");
let turnX = true;
let count = 0;

let winPatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        count++;
        if (turnX === true) {
            box.innerText = "X";
            box.style.color = "red";
            turnX = false;
        }
        else {
            box.innerText = "O";
            box.style.color = "";
            turnX = true;
        }
        let isWinner = checkWinner();
        box.disabled = true;
        if (count === 9 && isWinner != true) {
            gameDraw();
        }
    })
})

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                winMsg.innerText = `${pos1} is Winner!!!`;
                winPage.classList.remove("hide");
                disableButtons();
                let isWinner = true;
                return isWinner;  
            }
        }
    }
    
}

const resetGame = () =>{
    boxes.forEach((box)=>{
        box.innerText = "";
    })
    count=0;
    enableButtons();
}

resetBtn.addEventListener("click",resetGame);

const disableButtons = () =>{
    boxes.forEach((box)=>{
        box.disabled = true;
    })
}

const enableButtons = () =>{
boxes.forEach((box)=>{
        box.disabled = false;
        box.innerText = "";
    })
}

const newGame = () =>{
    enableButtons();
    winPage.classList.add("hide");
    count=0;
    
}

newBtn.addEventListener("click",newGame);

const gameDraw = () =>{
    winPage.classList.remove("hide");
    winMsg.innerText = "Game Draw!!!";
}