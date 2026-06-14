let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");

let msg = document.querySelector("#msg");

let userscorepara=document.querySelector("#user-score");
let compscorepara=document.querySelector("#comp-score");





const gencompchoice =()=>{
    let options = ["rock", "paper", "scissors"];
    let randidx=Math.floor(Math.random()*3);
    return options[randidx];


};

let drawgame=()=>{
    console.log("game was draw");
    msg.innerText="Game Was Draw, Play Again";
};

let showwinner =(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText = `You win! Your ${userchoice} beats ${compchoice}`;

        // msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        msg.innerText = `You lost. ${compchoice} beats your ${userchoice}`;

        // msg.style.backgroundColor="red";
    }

};

let playgame =(userchoice)=>{
    console.log("user choice =", userchoice);
    let compchoice = gencompchoice();
    console.log("comp choice =", compchoice);

    if(userchoice === compchoice){
        drawgame();
    }
    else {
        let userwin = true;
        
        if(userchoice === "rock"){
 
            userwin = compchoice === "paper" ? false : true;
        }
        else if(userchoice === "paper"){
            
            userwin = compchoice === "scissors" ? false : true;
        }
        else {
          
            userwin = compchoice === "rock" ? false : true;
        }
        
        showwinner(userwin, userchoice, compchoice);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{

        let userchoice = choice.getAttribute("id");
        console.log("choice was clicked", userchoice);
        playgame(userchoice);



    });

});



