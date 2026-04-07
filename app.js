let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.getElementById("msg");
const userScoreId=document.getElementById("player-score");
const compScoreId=document.getElementById("computer-score");


//generate computer choice
let generateCompChoice=()=>{
    let options=["stone","paper","scissor"];
    let randomNum=Math.floor(Math.random()*3);
    return options[randomNum];
}
const drawGame=(userChoice,compChoice)=>{
    msg.innerText=`It's a tie! You both chose ${userChoice}`;
    msg.style.backgroundColor="black";

    
}

const showWinner=(userWin, userChoice, compChoice)=>{
    if (userWin){
        userScore++;
        userScoreId.innerText=userScore;
        msg.innerText=`You win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScoreId.innerText=compScore;
        msg.innerText=`You lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}




//play Game function
const playGame=(userChoice)=>{
    const compChoice=generateCompChoice();
    

    if(userChoice===compChoice){
        //Game is a tie
        drawGame(userChoice,compChoice);
    }
    else{

        let userWin=true;
        if(userChoice==="stone"){
            userWin=compChoice==="paper" ? false : true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissor" ? false : true;
        }
        else{
            userWin=compChoice==="stone" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
    
}

choices.forEach((choice)=>{
    choice.addEventListener("click",(e)=>{
       
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);

    });

});