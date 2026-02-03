let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genCompChoice = () => {

    const options =["rock","paper","sceissor"];
    const randIdx = Math.floor(Math.random() * 3 );
    return options[randIdx];
};

const DrawGame = () => {

    msg.innerText = "Game Draw ! play again";
    msg.style.backgroundColor=" rgb(19, 73, 143)";
};

const showWinner = (userWin , userChoice , compChoice) => {

    if (userWin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText = 'You Won !';
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorepara.innerText=compScore;
        msg.innerText = 'You Loss !';
        msg.style.backgroundColor="red";
    }
};

const playGame = (userChoice) => {

        console.log("user choice = ",userChoice);
        //genrate computer choice 
        const compChoice = genCompChoice();
        console.log("computer choice =",compChoice);

        if(userChoice === compChoice){
            //Draw game
            DrawGame();
        }
        else{
           let  userWin=true;
           if(userChoice === "rock"){
                // paper , sceissor
            userWin = compChoice === "paper" ? false : true ;

           }
           else if (userChoice === "paper"){
                //rock , sceissor
            userWin = compChoice === "sceissor" ? false : true ;
           }
           else{

            userWin = compChoice === "rock" ? false : true ;
           }
           showWinner (userWin,userChoice,compChoice);
        }
};

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{

        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
        
        
    });
});