let userScore = 0;
let computerScore =0;
const userScoreParagraph = document.querySelector('#user-score');
const ComputerScoreParagraph = document.querySelector('#comp-score');

const choices = document.querySelectorAll(".choice");
const drawGame=()=>{
    msg.innerText="Game Draw.";
    msg.style.backgroundColor="white";
}

const showWinner = (userWin, userChoice,computerChoice) => {
    if (userWin == true) {
        msg.innerText = `You Won!!!`;
        msg.style.backgroundColor = "pink";
        msg.style.color = "brown";
        userScore++;
        userScoreParagraph.innerText=userScore;
    }
    else {
        msg.innerText = `Better Luck Next time :) `;
        computerScore++;
        msg.style.backgroundColor = "brown";
        msg.style.color = "pink";
        ComputerScoreParagraph.innerText=computerScore;
    }
}

const generateComputerChoice=()=>{
    const options = [ "rock","paper","scissors"];
    const computerChoiceIndex=Math.floor(Math.random()*3);
    return options[computerChoiceIndex];
}

const playGame=(userChoice)=>{
    const computerChoice = generateComputerChoice();
    if(computerChoice===userChoice){
        drawGame();
    }
    else {
        let userWin = true;
        if(userChoice === "rock"){
            userWin = computerChoice ==="paper"?false:true;

        }
        else if(userChoice == "paper"){
            userWin = computerChoice==="scissors"?false:true;
        }
        else{
            userWin = computerChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,computerChoice);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})