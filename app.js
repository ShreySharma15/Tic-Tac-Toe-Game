let boxes = document.querySelectorAll(".box");
console.log(boxes);
const winningPatterns =[
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]
]
let gameOver = false;
let Xturn = true;
for(let i =0 ; i<9; i++){
    boxes[i].addEventListener("click",()=>{
        if(boxes[i].innerText !== ""){
            return;
        }
        if(Xturn){
            boxes[i].innerText="X";
            Xturn=false;
        }
        else{
            boxes[i].innerText="O";
            Xturn=true;
        }
        checkWinners() ; 
        checkDraw();      
    })
}
let win = document.querySelector("h3");

const checkWinners =()=>{
    for(let pattern of winningPatterns){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if (val1 != "" && val2 != "" && val3 != "" ){
            if(val1 === val2 && val2 === val3){
                win.innerText = `${val1} is the Winner!`;
                win.style.display="block";
                disableBox();
                gameOver = true;
            }
        }
        
    }
}

const checkDraw = () =>{
    let isDraw = true;
    for(let i =0;i<9;i++){
        if(boxes[i].innerText == ""){
            isDraw = false;
        }
    }
    if( isDraw && !gameOver){
        win.innerText = "Its a Draw!";
        win.style.display="block";
        disableBox();
        gameover = true;
    }
    

}

const disableBox=()=> {
    for(let i = 0 ; i < 9 ;i++){
        boxes[i].disabled=true;
    }
}
const enableBox=()=> {
    for(let i = 0 ; i < 9 ;i++){
        boxes[i].disabled=false;
    }
}


let rstBtn = document.querySelector("#reset-btn");
rstBtn.addEventListener("click",()=>{
    for(let i = 0 ; i<9 ; i++){
        boxes[i].innerText="";
        Xturn = true;
        win.style.display="none";
        enableBox();
        gameOver = false;
    }
})