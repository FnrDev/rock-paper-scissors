/*------------------------ Cached Element References ------------------------*/
const resultDisplayEl = document.querySelector('#result-display')
const rockButtonEl = document.querySelector('#rock')
const paperButtonEl = document.querySelector('#paper')
const scissorsButtonEl = document.querySelector('#scissors')

/*-------------------------------- Constants --------------------------------*/
const choices = ['rock', 'paper', 'scissors']

/*-------------------------------- Variables --------------------------------*/
let playerChoice
let computerChoice
let message

/*-------------------------------- Functions --------------------------------*/
function play(event) {
    computerChoice = choices[Math.floor(Math.random() * 3)]
    playerChoice = event.target.id

    // tie 
    if (playerChoice === computerChoice) {
        console.log('TIE Game!')
        message = 'Tie Game!'
    } else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        console.log('You win!')
        message = 'You win!'
    } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        console.log('You win!')
        message = 'You win!'
    } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        console.log('You win!')
        message = 'You win!'
    } else {
        console.log('You lose!')
        message = 'You lose!'
    }

    resultDisplayEl.innerHTML = `${message}, You picked <b>${playerChoice}</b> and computer picked <b>${computerChoice}</b>`

    console.log('Player choice ', playerChoice)
    console.log('Computer choice ', computerChoice)
}

/*----------------------------- Event Listeners -----------------------------*/
rockButtonEl.addEventListener('click', play)
paperButtonEl.addEventListener('click', play)
scissorsButtonEl.addEventListener('click', play)