'use strict';
const player0El =document.querySelector('.player--0');
const player1El =document.querySelector('.player--1');
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('#btn--new');
const btnRoll = document.querySelector('#btn--roll');
const btnHold = document.querySelector('#btn--hold');

score0El.textContent = 0;
score1El.textContent = 0;
diceEl.classList.add('hidden');

let scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing=true;

const switchPlayer=function(){
// reset current score
    currentScore = 0;
    document.getElementById(`current--${activePlayer}`).textContent = 0;

    // switch player
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0El.classList.toggle('player--active');
     player1El.classList.toggle('player--active');
}
// Rolling the dice
btnRoll.addEventListener('click', function () {

  if(playing){
  const dice = Math.trunc(Math.random() * 6) + 1;

  // show dice
  diceEl.classList.remove('hidden');
  diceEl.src = `./image/dice-${dice}.png`;

  if (dice !== 1) {
    // add to current score
    currentScore += dice;
    document.getElementById(`current--${activePlayer}`).textContent = currentScore;
  } else {
    //switch to next player
    switchPlayer();

  }}
});
btnHold.addEventListener('click', function () {
  if(playing){
  // 1. Add current score to active player's total score
  scores[activePlayer] += currentScore;

  // 2. Update the UI for total score
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];

  // 3. Check if the player won the game
  if (scores[activePlayer] >= 20) {

    playing=false;
    // winner style

    document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
      document.querySelector(`.name--${activePlayer}`).textContent=`I am the Winner 💪💪`;

        
diceEl.classList.add('hidden');
    // remove active highlight
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');

    // disable buttons (optional)
   // btnRoll.disabled = true;
   // btnHold.disabled = true;

  } else {
    // player did not win → switch player
    switchPlayer();
  }

}
});
btnNew.addEventListener('click', function () {
  // 1. Reset all scores
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  // 2. Reset UI scores
  document.getElementById('score--0').textContent = 0;
  document.getElementById('score--1').textContent = 0;
  document.getElementById('current--0').textContent = 0;
  document.getElementById('current--1').textContent = 0;

  // 3. Remove winner class
  document.querySelector('.player--0').classList.remove('player--winner');
  document.querySelector('.player--1').classList.remove('player--winner');

  // 4. Set player 0 as active, remove active from player 1
  document.querySelector('.player--0').classList.add('player--active');
  document.querySelector('.player--1').classList.remove('player--active');
  document.querySelector('.name--0').textContent = 'Player 1';
  document.querySelector('.name--1').textContent = 'Player 2';


  // 5. Reset dice appearance (optional)
  diceEl.classList.remove('hidden');
  
});
