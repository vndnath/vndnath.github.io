// script.js
// by Nathanael Wayashe, October 2026

let secret = Math.floor(Math.random() * 10) + 1; // random number 1-10
let attempts = 0;

function checkGuess() {
  const guess = parseInt(document.getElementById('guess').value);
  const message = document.getElementById('message');

  if (isNaN(guess) || guess < 1 || guess > 10) {
    message.textContent = 'Enter a number from 1 to 10.';
    message.className = 'miss';
    return;
  }

  attempts++;
  document.getElementById('attempts').textContent = 'Guesses: ' + attempts;

  if (guess === secret) {
    message.textContent = 'You win! The number was ' + secret + '.';
    message.className = 'win';
  } else if (guess < secret) {
    message.textContent = guess + ' is too low. Try again!';
    message.className = 'miss';
  } else {
    message.textContent = guess + ' is too high. Try again!';
    message.className = 'miss';
  }
}

function resetGame() {
  secret = Math.floor(Math.random() * 10) + 1;
  attempts = 0;
  document.getElementById('attempts').textContent = 'Guesses: 0';
  document.getElementById('message').textContent = '';
  document.getElementById('guess').value = '';
}

document.getElementById('submit').addEventListener('click', checkGuess);
document.getElementById('reset').addEventListener('click', resetGame);
