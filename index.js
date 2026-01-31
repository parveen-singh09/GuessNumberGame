let no = parseInt(Math.random() * 100 + 1);
const submit = document.querySelector('#subt');
const userinput = document.querySelector('#guessfield');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.LastResult');
const loworhigh = document.querySelector('.loworhigh');
const startover = document.querySelector('.result');

const p = document.createElement('p');
let prevGuess = [];
let numguess = 1;
let playgame = true;

if(playgame){
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userinput.value)
        validate(guess);
    })
}
function validate(guess){
    if(isNaN(guess) || guess < 1 || guess > 100){
        alert('Please enter a valid number');
    }
    else {
        prevGuess.push(guess);
        if(numguess === 10){
            displayguess(guess);
            displaymessage(`Game Over. Random Number was ${no}`);
            endgame();
        }
        else{
            displayguess(guess);
            checkguess(guess);
        }
    }
    
}
function checkguess(guess){
    if(guess === no){
        displaymessage(`Your guess is right`);
        endgame();
    }
    if(guess < no){
        displaymessage(`Your guess is too low`);
    }
    else{
        displaymessage(`Your guess is high`);
    }
}
function displayguess(guess){
    userinput.value = '';
    guessSlot.innerHTML += `${guess}, `;
    numguess++;
    remaining.innerHTML = `${11 - numguess}`;
}
function displaymessage(message){
    loworhigh.innerHTML = `<h2>${message}</h2>`
}
function endgame(){
    userinput.value = '';
    userinput.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = `<h2 id = "newgame" >Tap Here To Start New Game</h2>`;
    startover.appendChild(p);
    playgame = false;
    newgame();
}
function newgame(){
    const newgamebutton = document.querySelector('#newgame');
    newgamebutton.addEventListener('click', function(e){
        no = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numguess = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${11 - numguess} `;
        userinput.removeAttribute('disabled');
        startover.removeChild(p);
        playgame = true; 
        loworhigh.innerHTML = '';
    })

}